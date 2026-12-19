---
title: nvidia-smi 报不到 GPU？先数 /dev 节点：一次沙箱设备隔离与 8GB 显存依赖锁定实录
layout: '@/layouts/Post'
date: 2026-12-19
tags:
  - NVIDIA
  - devtmpfs
  - CUDA
  - ONNX
  - Ultralytics
  - 依赖锁定
categories:
  - 编程
label:
  - 原创
description:
  - 在隔离终端里 nvidia-smi 找不到卡，不一定是驱动坏了：/dev 被 tmpfs 覆盖时设备节点只剩 7 个。本文用 7 对 254 个节点的对账、580.196.07 驱动与 8188 MiB 显存复跑，复盘设备可见性定位、6 个依赖版本锁定和 ONNX 导出 IoU 1.0000 的自检闭环。
image:
  - /cover/Gpu-Dev-Nodes.jpg
---

# nvidia-smi 报不到 GPU？先数 /dev 节点：一次沙箱设备隔离与 8GB 显存依赖锁定实录

**一句话结论：隔离终端里 `nvidia-smi` 看不到卡，先别急着重装驱动，跑一遍 `ls /dev/nvidia*` 和 `mount | grep ' /dev '` 数设备节点——我这次两个执行上下文的差距是 7 个节点对 254 个节点，根因是 `/dev` 被一层 32MB tmpfs 覆盖；换到宿主机上下文后驱动 580.196.07、RTX 4060 Laptop 8188 MiB 全部可见，再用约束文件锁住 torch 2.14.1+cu126 等 6 个版本，最终把 ONNX 导出 10.2 MB、PT 与 ONNX 输出 IoU 1.0000 的链路跑通。**

素材来自 2026-12-14 一次旋转框检测项目的环境初始化，以及 12-19 在本机另一执行上下文的完整复跑。宿主机是 Ubuntu 24.04 系、驱动 580.196.07、CUDA Version 13.0，项目虚拟环境为 Python 3.12.14。为可复用，我把场景名、内部路径、项目标识和人员信息全部去掉，只保留方法、命令、版本号与实测数字；凡属官方文档口径或我的推断，文中单独标出，不混进实测。

![等距极简技术示意图：GPU 板卡、设备节点与容器隔离层，深色背景](/cover/Gpu-Dev-Nodes.jpg)

## 一、现象

我第一反应是「这台机器没有显卡」。12-14 在项目里跑 `nvidia-smi` 失败，当时能拿到的旁证又很矛盾：`lspci` 认得出 AD107M，`/proc/driver/nvidia` 可读，内核模块 `nvidia`、`nvidia_uvm`、`nvidia_drm`、`nvidia_modeset` 都正常加载。驱动在、设备在、PCI 在，唯独用户态工具拿不到设备，典型的「看得见驱动，摸不着节点」。

这次最值得管的地方是它不报错到具体的层级。`nvidia-smi` 走的是 NVML，NVML 初始化失败时给的是一句笼统的失败信息；如果只是照着「NVIDIA-SMI has failed because it couldn't communicate with the NVIDIA driver」去搜，很容易一路走到重装驱动、换内核版本、改 `Secure Boot` 上，而这些动作在设备节点根本不存在时一条都不会生效。官方 [nvidia-smi 文档](https://docs.nvidia.com/deploy/nvidia-smi/index.html)明确说大部分功能由底层 NVML 提供，[NVML 开发者页](https://developer.nvidia.com/nvidia-management-library-nvml)也写明它是 `nvidia-smi` 的底层库——所以「工具失败」和「驱动失败」不是同一件事。

12-19 我在宿主机上下文重跑同一组检查，得到的是完全相反的结果。把两个上下文并排放，差异一眼就能定位在哪一层：

| 检查项 | 12-14 隔离上下文 | 12-19 宿主机上下文 | 变化 |
|---|---|---|---|
| PID 1 | bash | systemd | 进程命名空间不同 |
| cgroup | 应用级 scope | `0::/init.scope` | 资源视图不同 |
| `/dev` 挂载 | 32MB tmpfs 覆盖 | `udev on /dev type devtmpfs`（size=12094800k，nr_inodes=3023700） | 设备视图被替换 |
| `/dev` 节点数 | 7 | 254 | 相差 247 个 |
| `/dev/nvidia*` | 无 | 5 个（nvidia0、nvidiactl、nvidia-modeset、nvidia-uvm、nvidia-uvm-tools） | 从 0 到 5 |
| `nvidia-smi` | 初始化失败 | 正常，Driver Version 580.196.07 | 由不可用到可用 |

来源：12-14 工作日志；12-19 本机 `ps -p 1 -o comm=`、`cat /proc/1/cgroup`、`mount | grep ' /dev '`、`ls -A /dev | wc -l` 与 `ls -la /dev/nvidia*` 输出。这里最容易被忽略的一点是：`/dev` 是挂载点而不是普通目录，被 tmpfs 覆盖后，宿主侧真实存在的 254 个节点对该进程一律不可见，日志里干干净净，没有任何「权限不足」或「驱动崩溃」的痕迹。

## 二、定位

我按「进程 → 挂载 → 节点 → 驱动 → 框架」的顺序查，每一层只跑一条能给出明确判据的命令，不跳级。这个顺序的好处是：每往前一步，排除的范围是确定的，不会因为中间一层没查就误判。

| 命令 | 期望输出 | 它说明什么 | 来源 |
|---|---|---|---|
| `ps -p 1 -o comm=` | 宿主机为 `systemd`，隔离上下文为 `bash` | 是否处在独立 PID 命名空间 | 12-19 复跑 / 12-14 日志 |
| `cat /proc/1/cgroup` | 宿主机 `0::/init.scope` | cgroup 视图归属 | 12-19 复跑 |
| `mount \| grep ' /dev '` | `udev on /dev type devtmpfs` | `/dev` 是 devtmpfs 还是 tmpfs | 12-19 复跑 |
| `ls -A /dev \| wc -l` | 254 | 设备节点总量 | 12-19 复跑 |
| `ls -la /dev/nvidia*` | 5 个主节点 + `nvidia-caps` 下 2 个 | NVML 能否枚举设备 | 12-19 复跑 |
| `cat /proc/driver/nvidia/version` | `NVRM version ... 580.196.07 ... GCC 13.3.0` | 内核态驱动是否加载 | 12-19 复跑 |
| `nvidia-smi --query-gpu=name,driver_version,memory.total,memory.used,utilization.gpu --format=csv,noheader` | `RTX 4060 Laptop GPU, 580.196.07, 8188 MiB, 726 MiB, 32 %` | 显存与算力实况 | 12-19 复跑 |

`nvidia-smi` 的 `--query-gpu` 加 `--format=csv,noheader` 是官方 [nvidia-smi 手册](https://docs.nvidia.com/deploy/nvidia-smi/index.html)给出的脚本化取值方式，比肉眼看表格更适合做前后对账。我这台机器上两次采样的已用显存分别是 712 MiB 和 726 MiB，利用率都是 32%，属于桌面环境常驻占用，不是训练进程。

定位结论是：驱动没问题、PCI 没问题、内核模块没问题，问题在设备节点这一层的可见性。Linux 的命名空间把全局资源包装成进程隔离的实例，[namespaces(7)](https://man7.org/linux/man-pages/man7/namespaces.7.html) 汇总了这 8 类命名空间与对应 `/proc` 文件；[cgroups(7)](https://man7.org/linux/man-pages/man7/cgroups.7.html) 则说明进程如何被组织成层级组。而 `/dev` 里的节点由 udev 依据内核 uevent 创建、管理权限，[udev(7)](https://man7.org/linux/man-pages/man7/udev.7.html) 写的就是这个机制。把这三条官方文档串起来：一个被裁剪过的命名空间加一层 tmpfs，足以让 NVML 失去所有可枚举的设备，而 [CUDA Linux 安装指南](https://docs.nvidia.com/cuda/cuda-installation-guide-linux/index.html) 里「验证系统有 CUDA-capable GPU」这一步默认你是能看见设备节点的。

## 三、方案

方案分两段：先把「在哪跑」定下来，再把「装什么」锁死。两段的代价不同，前者放弃的是在隔离终端里直接调 GPU，换回的是一条可复现的验证路径；后者放弃的是依赖「自动解析最新版」的便利，换回的是不重复下载、不回溯。

设备层面，我不再尝试在隔离上下文里补设备节点，而是把重活挪到宿主机上下文执行，并且规定任何一次环境变更前先跑上面那 7 条判据命令。这一步的代价很明确：隔离终端里依旧无法直接跑训练，凡涉及 GPU 的命令都要换上下文重跑一遍；收益是 `nvidia-smi --query-gpu` 的 8188 MiB 与 580.196.07 成了可回查的基线数字，后面所有算力估算都有锚点。

依赖层面，用约束文件锁住版本。项目虚拟环境里实测通过的 6 个关键版本如下，来源是 12-19 在虚拟环境里逐个 `import` 打印 `__version__` 的输出，以及 12-14 固化下来的 `requirements.txt`：

| 包 | 锁定版本 | 为什么锁它 | 来源 |
|---|---|---|---|
| torch | 2.14.1+cu126 | 与 CUDA 轮子索引绑定，不锁会被解析器换成 PyPI 的不带 cu 后缀的轮子 | 虚拟环境 import / requirements.txt |
| ultralytics | 8.4.238 | 导出与训练 API 的行为基线 | 虚拟环境 import |
| onnx | 1.23.2 | 决定可用 opset 上限 | 虚拟环境 import |
| onnxruntime | 1.20.1 | 更新版依赖 cuda-bindings，PyPI 上经常拉不到直接超时 | requirements.txt 注释 |
| opencv-python | 5.1.0 | 与宿主机 cv2 5.1.0 对齐，减少行为差异 | 虚拟环境 import |
| numpy | 2.5.4 | 钉 `numpy<2` 会与新版 torch 冲突，解析器反复回溯 | requirements.txt 注释 |

安装顺序我按 [PyTorch 官方安装页](https://pytorch.org/get-started/locally/) 的口径先装 CUDA 版 torch、再装其余，并且用约束文件把 torch 版本钉死。约束文件的作用在 [pip User Guide](https://pip.pypa.io/en/stable/user_guide/#constraints-files) 里写得很清楚：它只限制「装哪个版本」，不决定「装不装」，也不会因为写进约束文件就触发安装——这正是我想要的「只压版本、不改依赖集合」。[uv 的包索引文档](https://docs.astral.sh/uv/concepts/indexes/)则说明默认从 PyPI 解析，换成镜像源属于索引配置，不动锁定的版本本身。CUDA 轮子从 [download.pytorch.org/whl/cu126](https://download.pytorch.org/whl/cu126) 取，这个索引里能看到 `cuda-bindings`、`nvidia-cuda-runtime-cu12`、`torch` 等包名，和 `onnxruntime` 新版拉不到的那个 `cuda-bindings` 是同名不同源，排查时容易混。

最后的闭环不是「装完能 import」，而是跑一遍最小全链路。12-14 用单类别合成小样本（8 张训练图 + 4 张验证图）实测的结果：

| 检查项 | 做法 | 实测结果 | 来源 |
|---|---|---|---|
| 数据自检 | `verify_dataset` 校验标注与目录 | 通过 | 12-14 日志 |
| 训练 | 跑 1 epoch | `angle_loss` 正常下降 | 12-14 日志 |
| 导出 | `format="onnx"` 导出 | 生成 10.2 MB 单文件 | 12-14 日志 |
| 一致性 | PT 与 ONNX 同输入比对 | IoU = 1.0000 | 12-14 日志 |

导出这一步的口径可以对着 [Ultralytics export 文档](https://docs.ultralytics.com/modes/export/) 与 [ONNX 集成文档](https://docs.ultralytics.com/integrations/onnx/) 核：默认 `opset=18`、`simplify=True`，OBB 任务官方权重默认 `imgsz=1024`，导出文件把 `names`、`task`、`imgsz`、`stride` 等写进 metadata。ONNX 侧的 [官方 intro](https://onnx.ai/onnx/intro/) 解释了 opset 与计算图概念，[ONNX 官方仓库](https://github.com/onnx/onnx) 给出 IR 与算子规范，[ONNX Runtime 文档](https://onnxruntime.ai/docs/) 则明确模型验证由使用者负责、运行时只保证符合 ONNX 规范——所以那个 IoU 比对必须自己做，不能指望运行时替你担保。以上官方文档均于 2026-12-19 核对。

## 四、踩坑

第一个坑是「没 GPU」的初判。12-14 早先的记录写着本机无 GPU、20 核 23G、无 torch，据此把训练排到了外部机器。误判来自把「隔离终端里 `nvidia-smi` 失败」等价于「硬件不存在」。根因就是前面那层 tmpfs 覆盖，修法是换上下文跑 `nvidia-smi` 与 `lspci | grep -i nvidia`，看到 `AD107M [GeForce RTX 4060 Max-Q / Mobile]` 之后结论才被推翻。代价是前后两套算力预算要重算，早先按「无本地 GPU」写的排期全部作废。

第二个坑是 `numpy<2`。习惯性地给 numpy 加个上限想避开 2.x 的破坏性变更，结果解析器和新版 torch 的要求打架，反复回溯卡了 50 min。[NumPy 2.0.0 Release Notes](https://numpy.org/doc/stable/release/2.0.0-notes.html) 说得很直白：2.0 是 2006 年以来第一个主版本，含 ABI break，针对 1.xx 编译的二进制包在 2.0 下会直接 `ImportError`；反过来，钉死 `<2` 也会让要求 numpy>=2 的新版 torch 无解。修法是取消上限，直接锁 2.5.4。代价是放弃了「万一某个老包不兼容」的退路，换来解析器一次通过。

第三个坑是没有约束文件时重复下载。安装其余依赖时，解析器会从 PyPI 再拉一份不带 cu 后缀的 torch 轮子，实测多下约 6 GB、白等半小时。修法是把 torch 版本写进约束文件，配合 `uv pip install -c <约束文件> -r requirements.txt` 使用；代价是每次想升 torch 都得显式改两处，不能靠「装最新版」蒙混过去。

第四个坑是 `onnxruntime` 追新。更新版本依赖 `cuda-bindings`，在 PyPI 上经常拉不到直接超时，最后锁到 1.20.1。代价是拿不到新版本的算子与性能改进，收益是导出链路不再卡在装包这一步。顺带一提，PyPI 直连不稳时换清华镜像源，本项目实测官方源超时、镜像 1 分钟内装完；这属于索引配置，不影响上面锁定的 6 个版本。

第五个坑在自检脚本自己身上：`verify_dataset` 里有一处面积伪归一化，小图上算出来的占比看着正常，换到实际尺寸就失真。修法是改用鞋带公式算多边形面积，并在输出里给出 imgsz 等效像素建议。这个坑最隐蔽，因为它不报错、不崩溃，数字也「看起来合理」，只有把面积口径和输入尺寸一起对账才会露出来。

| 坑 | 现象 | 误判 | 根因 | 修法 |
|---|---|---|---|---|
| 设备不可见 | `nvidia-smi` 初始化失败 | 认为硬件不存在 | `/dev` 被 tmpfs 覆盖，7 个节点 | 换上下文 + 数节点 |
| numpy 上限 | 解析卡 50 min | 以为网络慢 | `<2` 与新版 torch 冲突 | 取消上限，锁 2.5.4 |
| 重复下载 | 多下约 6 GB、等半小时 | 以为包本来就大 | 未约束 torch 版本 | 约束文件钉版本 |
| onnxruntime 超时 | 装包中断 | 以为镜像故障 | 新版依赖 cuda-bindings | 锁 1.20.1 |
| 面积伪归一化 | 占比数值合理但失真 | 以为标注没问题 | 面积口径与 imgsz 脱节 | 鞋带公式 + 等效像素 |

关于算力取舍，这里有一条**推断**，强度标为「未实测、按 8188 MiB 显存估算」：输入尺寸上限到 1280 时只有最小规格模型能跑，主方案取 1024 配 batch 6，中规格模型只能退到 640 做对照；正式训练前先跑 5 epoch 计时校准单轮耗时。这条没有进实测表，因为它来自显存预算而非跑出来的数字，写在这里是为了让排期逻辑可复核。[Ultralytics OBB 文档](https://docs.ultralytics.com/tasks/obb/) 给出的官方 OBB 默认输入尺寸是 1024，和这个估算方向一致，但官方文档口径不能当作我这台机器的实测结果。

## 五、可复用清单

1. 先确认执行上下文：`ps -p 1 -o comm=` 与 `cat /proc/1/cgroup`，对账动作是记下 PID 1 与 cgroup 路径，别把上下文信息省掉。
2. 数设备节点：`mount | grep ' /dev '`、`ls -A /dev | wc -l`、`ls -la /dev/nvidia*`，对账动作是确认 `/dev` 是 devtmpfs 且 nvidia 主节点齐全。
3. 再验驱动：`cat /proc/driver/nvidia/version` 与 `nvidia-smi --query-gpu=name,driver_version,memory.total --format=csv,noheader`，对账动作是把 580.196.07 与 8188 MiB 写进环境基线。
4. 锁依赖：先按 [PyTorch 安装页](https://pytorch.org/get-started/locally/) 装 CUDA 版 torch，再用约束文件装其余；对账动作是逐个 `import` 打印 `__version__`，与锁定的 6 个版本逐项比对。
5. 跑最小闭环：数据自检 → 1 epoch → ONNX 导出 → PT/ONNX 一致性比对；对账动作是记下导出文件大小与 IoU 数值，缺一项就不算通过。
6. 文档口径单独标日期：官方文档会变，把核对日期写在数值旁边，避免三个月后把当时的默认值当成当前默认值。

## 常见问题（FAQ）

**Q1：`nvidia-smi` 报连不上驱动，第一件事该做什么？**
先别动驱动。跑 `ls -la /dev/nvidia*` 与 `mount | grep ' /dev '`，看节点是否存在、`/dev` 是不是 devtmpfs。我这次宿主机有 5 个 nvidia 主节点、共 254 个 `/dev` 节点，隔离上下文只有 7 个节点且无 nvidia 节点。节点缺失属于设备可见性问题，重装驱动不会补出节点；命名空间与 cgroup 的口径可查 [namespaces(7)](https://man7.org/linux/man-pages/man7/namespaces.7.html)。

**Q2：为什么 `lspci` 和 `/proc/driver/nvidia` 都正常，`nvidia-smi` 还是失败？**
它们看的是不同层。`lspci` 读 PCI 配置空间，`/proc/driver/nvidia` 是内核态驱动导出的信息，而 `nvidia-smi` 依赖 NVML 通过 `/dev/nvidia0`、`/dev/nvidiactl` 这类字符设备与驱动通信。设备节点被 tmpfs 覆盖后，前两者照常可读，NVML 却枚举不到任何设备。[NVML 开发者页](https://developer.nvidia.com/nvidia-management-library-nvml) 说明它是 `nvidia-smi` 的底层库。

**Q3：约束文件和 requirements.txt 到底差在哪？**
约束文件只限制版本，不决定装不装，也不会因为列进去就安装；requirements 才决定装哪些包。这正是「只压版本、不改依赖集合」需要的语义，见 [pip User Guide](https://pip.pypa.io/en/stable/user_guide/#constraints-files)。我这次用约束文件钉住 torch 2.14.1+cu126，requirements 里列 ultralytics、onnx、onnxruntime 等，两者分开写。

**Q4：为什么不能给 numpy 加 `<2` 上限？**
NumPy 2.0 带 ABI break，针对 1.xx 编译的包在 2.0 下会 `ImportError`；而新版 torch 反过来要求 numpy>=2，钉 `<2` 会让解析器反复回溯，我这次实测卡了 50 min。细节见 [NumPy 2.0.0 Release Notes](https://numpy.org/doc/stable/release/2.0.0-notes.html)。做法是直接锁 2.5.4，别加上限。

**Q5：ONNX 导出成功就算链路通了吗？**
不算。导出只说明计算图能被序列化，输出是否等价要自己比对。[ONNX Runtime 文档](https://onnxruntime.ai/docs/) 明确模型验证由使用者负责，运行时只校验符合 ONNX 规范。我这次导出 10.2 MB 单文件后，又用同输入比对 PT 与 ONNX 输出，拿到 IoU = 1.0000 才收工；导出参数口径见 [Ultralytics ONNX 集成文档](https://docs.ultralytics.com/integrations/onnx/)。

**Q6：8GB 显存上输入尺寸和 batch 怎么定？**
这里只有估算，没有实测：按 8188 MiB 推，1280 只有最小规格模型能跑，1024 配 batch 6 较稳，中规格模型退到 640 做对照，正式训练前跑 5 epoch 计时校准。官方 OBB 默认 1024（见 [Ultralytics OBB 文档](https://docs.ultralytics.com/tasks/obb/)）可作方向参考，但具体上限必须按自己机器的 `nvidia-smi --query-gpu=memory.total` 与实测占用重算。

## 结论

把「驱动、设备节点、框架」三层分开查，先用 `ls /dev/nvidia*` 定设备可见性，再用约束文件把版本钉死，最后用一次最小闭环给出可对账的数值；这个方法在容器、IDE 内置终端、远程沙箱这类执行上下文里都成立。适用边界也清楚：如果 `nvidia-smi` 本身正常但 `torch.cuda.is_available()` 为假，那属于 CUDA 运行时与轮子版本的事，[PyTorch 安装页](https://pytorch.org/get-started/locally/) 给了验证命令，和本文的设备节点问题不是一回事。

## 延伸阅读

站内：[构建成功也可能验错目录：Astro 发布脚本的 outDir 对账陷阱](/coding/BLOG_ASTRO_OUTDIR_VERIFY/)、[df 与 du 对不上？先查 Docker](/coding/BLOG_DF_DU_DOCKER/)、[Linux学习笔记](/coding/linux-study-notes/)。

官方文档（2026-12-19 核对）：[nvidia-smi 手册](https://docs.nvidia.com/deploy/nvidia-smi/index.html)、[CUDA Linux 安装指南](https://docs.nvidia.com/cuda/cuda-installation-guide-linux/index.html)、[NVML](https://developer.nvidia.com/nvidia-management-library-nvml)、[namespaces(7)](https://man7.org/linux/man-pages/man7/namespaces.7.html)、[cgroups(7)](https://man7.org/linux/man-pages/man7/cgroups.7.html)、[udev(7)](https://man7.org/linux/man-pages/man7/udev.7.html)、[PyTorch 安装](https://pytorch.org/get-started/locally/)、[cu126 轮子索引](https://download.pytorch.org/whl/cu126)、[pip Constraints Files](https://pip.pypa.io/en/stable/user_guide/#constraints-files)、[uv Package indexes](https://docs.astral.sh/uv/concepts/indexes/)、[NumPy 2.0.0 Release Notes](https://numpy.org/doc/stable/release/2.0.0-notes.html)、[Ultralytics export](https://docs.ultralytics.com/modes/export/)、[Ultralytics ONNX](https://docs.ultralytics.com/integrations/onnx/)、[Ultralytics OBB](https://docs.ultralytics.com/tasks/obb/)、[ONNX intro](https://onnx.ai/onnx/intro/)、[ONNX 官方仓库](https://github.com/onnx/onnx)、[ONNX Runtime 文档](https://onnxruntime.ai/docs/)。
