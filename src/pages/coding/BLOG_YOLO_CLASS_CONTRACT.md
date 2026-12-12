---
title: best.pt 推理全是 unknown：自定义分割权重的类别契约与 33 项自检
layout: '@/layouts/Post'
date: 2026-12-12
tags:
  - Ultralytics
  - YOLO11-Seg
  - 类别映射
  - TensorRT
  - 机器人视觉
  - 离线自检
categories:
  - 编程
label:
  - 原创
description:
  - 拿到 best.pt 接进视觉管线，最危险的不是报错，而是类别名与代码预设不一致时按索引硬解，把一类物体静默标成另一类。本文用 33 项离线自检、30 帧 56.3 fps 的占位基线，复盘类别名对齐、权重体检与缺依赖降级的完整做法。
image:
  - /cover/Yolo-Class-Contract.jpg
---

# best.pt 推理全是 unknown：自定义分割权重的类别契约与 33 项自检

**一句话结论：接自训练权重时别按索引硬解类别，先跑一次 `--inspect` 打印类别映射，按类名对齐、陌生类直接返回 `None`；我这次在没有 GPU、没有 torch、外网返回 502 的开发机上，靠 33 项离线自检和 30 帧 56.3 fps 的零依赖占位基线把管线先跑通，才敢把权重换上去。**

素材来自 2026-12-04 至 12-05 的一次桌面视觉管线搭建，以及 12-12 在本机上的完整复跑。环境是 Python 3.13.12、OpenCV 5.1.0、numpy 2.5.5。为可复用，我把场景名、内部路径、人员与项目标识全部去掉，只保留方法、参数、命令与实测数字；权重文件和真机部署不在本机验证范围，凡属官方文档口径或我的推断，文中都单独标出。

![等距极简技术示意图：分割掩码、类别标签与抓取点，深色背景](/cover/Yolo-Class-Contract.jpg)

## 一、现象

最该警惕的不是 `unknown`，而是「看起来正常」。下游拿到的每帧 JSON 里，`cls` 只要在既定类别表中，门禁就放行；`table_mm` 和 `grasp_mm` 会照着这个错类别算下去，机械臂抓错东西不抛异常、不写错误日志。我第一反应是去查模型精度，后来发现方向反了：这是权重与代码之间的类别契约问题，不是模型能力问题。

先看我这台机器能做什么。四条命令把环境契约定死：

```bash
python3 -V
python3 -c "import cv2,numpy;print('cv2',cv2.__version__,'numpy',numpy.__version__)"
python3 -c "import torch"
nvidia-smi
```

输出是 `Python 3.13.12`、`cv2 5.1.0 numpy 2.5.5`、`ModuleNotFoundError: No module named 'torch'`，以及 `NVIDIA-SMI has failed because it couldn't communicate with the NVIDIA driver`。继续探网络，`curl` 得到 `curl: (56) CONNECT tunnel failed, response 502`，Hugging Face 探测返回 `hf:000`。也就是说这台机器装不了 `ultralytics`、下不了权重、跑不了 GPU 推理。

| 环境事实 | 实测值 | 对结论的影响 |
|---|---|---|
| Python / OpenCV / numpy | 3.13.12 / 5.1.0 / 2.5.5 | 纯 CPU 的经典视觉管线可跑 |
| torch / ultralytics | 均 ModuleNotFoundError | 无法加载 `.pt` 权重 |
| GPU 驱动 | nvidia-smi 无法与驱动通信 | 无法导出或运行 engine |
| 外网 | CONNECT tunnel 502、hf:000 | 不能临时补依赖、补权重 |
| 训练产物 | 目录内无 runs/、无权重文件 | 只能验证管线，不能验证精度 |

这张表决定了后面所有取舍：在拿不到权重的前提下，「先跑通再换模型」不是妥协，是唯一能验证下游契约的路径。官方 [Predict 文档](https://docs.ultralytics.com/modes/predict/) 里 `conf` 默认 0.25、`imgsz` 默认 640，这类默认值只在新环境里有意义；我这台机器连 `Results` 对象都造不出来，所以第一步是把契约固定成不依赖模型的形式。

## 二、定位

诊断顺序我按「依赖与网络 → 产物是否存在 → 契约字段」走，而不是一上来怀疑模型。查产物的命令很朴素，结果是 `无 runs/`，目录里只有脚本、自检、说明和三个演示产物；据此我标一条**推断**（不是事实）：权重是在另一台机器上训练的。

接着把「模型问题」和「管线问题」拆开。官方 [Results 参考](https://docs.ultralytics.com/reference/engine/results/) 明确 `Results` 有 `names`（类别索引到类名的 dict）、`boxes`、`masks`；官方 [分割数据集文档](https://docs.ultralytics.com/datasets/segment/) 也写明 `names` 是类名到索引的字典，且顺序必须与标签文件里的类索引一致。这两条合起来给出判据：**类别身份只有「按名字对齐」一种可靠来源，索引只是名字的载体**。

我把可回查的数字整理成一张台账，写稿时没进这张表的数字一律不用：

| 事实 | 数值 | 来源 | 可公开 |
|---|---|---|---|
| 自检项数 | 33 PASS / 0 FAIL，6 组 | 本次 `python3 selftest.py`，2026-12-12 | 是 |
| 端到端帧率 | 30 帧 / 0.53 s / 56.3 fps | 本次 CLI `[done]` 行，2026-12-12 | 是 |
| 首跑帧率 | 30 帧 / 0.61 s / 49.1 fps | 会话 Bash 输出，2026-12-04 | 是 |
| 标定口径 | 0.45 mm/px，100px → 45mm | 本次 `[ok]` 行与自检 [3] | 是 |
| 时间戳 | 首帧 0.0、末帧 0.967 | 本次 `out/demo.jsonl` | 是 |
| 每帧目标 | 6 个，conf 0.75 / 0.6344 | 本次 `out/demo.jsonl` 首帧 | 是 |
| JSON 行数 | 30 行，与帧数一致 | 本次 `wc -l out/demo.jsonl` | 是 |

定位结论：先固定「权重 → 类别名 → 内部类别键 → 下游 JSON」这条链路，再谈精度。类别名乱序时静默错标，正是 [常见问题](#常见问题faq) 里 Q3 要回答的场景。官方 [Train 文档](https://docs.ultralytics.com/modes/train/) 说明 `best.pt` 是最佳验证 fitness 的 checkpoint、`last.pt` 用于恢复中断训练，所以体检对象只能是 `best.pt`。

## 三、方案

方案是三件事叠加：零依赖占位基线、按名解析的类别契约、权重的体检模式。每条都写清代价。

| 做法 | 代价 | 验证方式 | 实测数字 |
|---|---|---|---|
| classical 零依赖后端 | 只验证管线，不验证精度，不能拿去验收 | `python3 selftest.py` | 33 PASS / 0 FAIL |
| 按类名对齐 + 别名归一化 | 要维护别名表，陌生类返回 `None` 而非猜 | 自检 [6] 组 8 条 | 乱序、中文类名、dict 输入全 PASS |
| `--inspect` 权重体检 | 需要目标机器装好 ultralytics（本机未实测） | 打印任务类型与类别映射 | 输出 `OK` / `!!` 两种标记 |
| 缺依赖优雅降级 | 多一层 main 捕获，不隐藏原始错误 | 会话「缺依赖时」输出 | 一行 `[错误]` + 一行 `[提示]` |

第一步，占位基线跑通全链路：

```bash
python3 tea_vision.py --source demo --mm-per-px 0.45 --max-frames 30 \
  --save-image out/demo.jpg --jsonl out/demo.jsonl
```

本次复跑输出 `[ok] 使用线性标定 0.45 mm/px` 和 `[done] backend=classical frames=30 elapsed=0.53s fps=56.3`，同时打印 30 行 JSON、`out/demo.jsonl` 也是 30 行。下面是真实首帧片段（字段完整，仅省略部分对象以保证可读）：

```json
{"schema": "tea-vision/1.0", "frame": 1, "t": 0.033, "objects": [
 {"id": 3, "cls": "teapot", "conf": 0.6344, "bbox": [305.0, 248.0, 538.0, 353.0],
  "center_px": [421.5, 300.5], "anchor": "bbox", "table_mm": [189.7, 135.2],
  "radius_px": 117.2, "size_px": [233.0, 105.0], "grasp_mm": [189.7, 135.2, 90]}]}
```

自检 [4] 组逐项断言 `id`、`cls`、`conf`、`bbox`、`center_px`、`table_mm` 存在、`bbox` 为 4 元组、JSON 可序列化且中文不转义（[Python json 文档](https://docs.python.org/3/library/json.html) 说明 `ensure_ascii=False` 才原样输出非 ASCII 字符）。这一步的价值是：以后换任何权重，只要契约还在，下游主控不用改一行。跟踪 ID 的稳定性由 [Track 文档](https://docs.ultralytics.com/modes/track/) 的持久 ID 语义对齐，自检 [2] 组用 30 帧含轻微位移验证「末帧 ID 与首帧一致（无新生）」，我站内的 [只用 OpenCV 做多目标跟踪：从 CSRT 到 ID 生命周期](/coding/BLOG_OPENCV_MOT/) 讲的是同一类问题的另一条实现路径。

第二步，类别解析拆成独立函数，脱离 ultralytics 也能单测：输入 `model.names` 得到的名字表，做小写、空格与连字符归一化，命中别名表就映射到内部类别键，命中不了返回 `None`。代价是别名表要随类别表维护；收益是乱序时不会把小件静默标成大件。

第三步，`--inspect` 只加载权重、打印任务类型与类别映射后退出，不做推理，出现 `!!` 就说明类名对不上，改 `names` 重训或在别名表补名字。官方 [YOLO11 文档](https://docs.ultralytics.com/models/yolo11/) 的表里 `yolo11s-seg.pt` 对应实例分割，官方给的口径是 mAPmask50-95 37.8、CPU ONNX 117.6±4.9 ms、T4 TensorRT10 2.9±0.0 ms、10.1M 参数（官方文档，2026-12-12 核对，非本次实测）。许可上，官方 [License 页](https://www.ultralytics.com/license) 写明闭源商用、内部工具与嵌入式部署需要 Enterprise License，AGPL-3.0 路线要求开源整个项目；[官方仓库](https://github.com/ultralytics/ultralytics) 当前也是 AGPL-3.0。

导出这步我在本机**没有实测**，只核对了官方口径：[Export 文档](https://docs.ultralytics.com/modes/export/) 说 `half=True` 仍被接受但会告警、等价于 `quantize=16`；[TensorRT 集成文档](https://docs.ultralytics.com/integrations/tensorrt/) 明确 engine 是 hardware- 与 runtime-specific，绑定具体 GPU 型号、TensorRT 版本与 JetPack 版本。所以 `runs/segment/train/weights/best.engine` 必须在目标设备上导出，不能从台式机拷过去。README 里写的 `imgsz 960`、`conf 0.3`、200~500 张自标、`epochs=100`、`batch=8` 都是**建议参数，不是本次实测值**，我按事实纪律在这里标清。

## 四、踩坑

**坑一：大件被圆度规则排除。** 首轮自检只出 5 个目标 `{'fairness_cup': 1, 'gaiwan': 1, 'teacup': 3}`，报 `1 项失败 -> ['类别 teapot 命中']`。我一开始误判成阈值太严，其实是分类逻辑先按圆度筛，轮廓不规则的大件直接被排除。修法改成先按绝对面积识别大件，再走形状规则；复跑得到 6 个目标 `{'fairness_cup': 1, 'gaiwan': 1, 'teapot': 1, 'teacup': 3}`。这里能引用的官方依据是 [OpenCV Contour Features](https://docs.opencv.org/4.x/dd/d49/tutorial_py_contour_features.html)，`cv.contourArea()`、`cv.minEnclosingCircle()`、`cv.boundingRect()` 给的是几何量，圆度是派生判据，不能当类别判据用。

**坑二：时间戳是常量。** 首版 demo 源固定返回 `30.0`，于是 `--max-frames 3` 只有 2 行输出、首帧还写着 30.0。误判方向是「丢帧」，根因是时间源写死。改成帧序号除以 30 后，本次复跑首末帧 `t` 为 `0.0` 与 `0.967`，`out/demo.jsonl` 恰好 30 行，与 `[done]` 的 `frames=30` 对得上。

**坑三：类别乱序静默错标。** 这是最贵的一个。原先映射写成按索引取内部类别表，长度相等时按索引硬套；`data.yaml` 里类名顺序一变，或用了中文类名，推理不报错，只是所有标签整体错位。修法就是第三节的按名解析，并补了 8 条单测，其中「乱序按名字对齐，不按索引」「中文类名解析正确」「陌生类名返回 None 而非猜」三条正是原来会静默出错的场景。自检总数也从修前的规模扩到 33 项全通过。

**坑四：缺依赖抛裸 traceback。** 会话里 `--backend yolo` 直接甩出 `RuntimeError: 未安装 ultralytics` 的调用栈，运维上等于没给出口。修法是在 main 层捕获并输出两行：`[错误] 未安装 ultralytics。执行：pip install -U ultralytics` 和 `[提示] 先用离线基线验证管线：python tea_vision.py --source demo --backend classical`。同一轮回归里 `[6]` 组 8 条通过、演示仍可跑（`frames=1 elapsed=0.03s fps=33.6`），说明降级路径没破坏正常路径。

**坑五：渲染标签互相压住。** 三个 80px 间距的小件、标签约 110px 宽，画出来字叠字；自检 [5] 只断言「渲染尺寸与原图一致」「渲染确实改动了像素」，抓不到重叠。修法是给标签加错行偏移，代价是标签不再严格贴框，但可读性优先。

## 五、可复用清单

1. **先探环境**：跑 `python3 -V`、`import cv2,numpy`、`import torch`、`nvidia-smi`、外网连通性。对账：把结果写成「能做什么 / 不能做什么」两列，别靠记忆。
2. **查产物**：`ls runs/segment/train/weights/`，确认只有 `best.pt` 进入推理路径。对账：本机若无权重，明确标注「只验证管线」。
3. **跑离线自检**：`python3 selftest.py`。对账：33 PASS / 0 FAIL，6 组齐全。
4. **跑占位基线**：`python3 tea_vision.py --source demo --mm-per-px 0.45 --max-frames 30 --jsonl out/demo.jsonl`。对账：30 帧、30 行 JSON、首末帧 `t` 为 0.0 / 0.967、帧率写进日志（本次 56.3 fps）。
5. **体检权重**：`python3 tea_vision.py --inspect runs/segment/train/weights/best.pt`。对账：类别映射里不允许出现 `!!`。
6. **按名解析**：一律用 `model.names[int(cls)]` 取类名，再映射到内部类别键。对账：跑自检 [6] 组的乱序、中文、dict、陌生类四条用例。
7. **换引擎前确认目标机**：`yolo export model=... format=engine imgsz=960`。对账：在目标设备上导出，记录 GPU 型号与 TensorRT/JetPack 版本；本步骤本机未实测。
8. **回归一次**：换权重后重跑第 3、4 步。对账：帧数与 JSON 行数相等，帧率量级不突变。

## 常见问题（FAQ）

**Q1：为什么不能直接用 `model.names` 的索引顺序，非要维护别名表？** 因为索引是训练时 `names` 的排列结果，不是稳定身份。只要换一份 `data.yaml`、改一次类目顺序、或者把类名写成中文，索引含义就变了，而代码不会报错。别名表的代价是每次加类目要同步补一条，换来的是错配时能立刻看见 `!!` 或 `unknown`，而不是让机械臂按错误类别去抓。

**Q2：没有 GPU、装不了 ultralytics，这套自检还有意义吗？** 有，但要清楚它验证的是管线而不是精度。我这台机器 Python 3.13.12、OpenCV 5.1.0、无 torch、外网 502，仍然跑出了 33 项自检与 30 帧 56.3 fps 的占位基线。对账动作是「检测→跟踪→标定→JSON 契约」逐组断言，权重到位后只需把后端换掉，下游主控不用改。

**Q3：输出全是 `unknown`，先查哪里？** 先跑 `--inspect` 看类别映射，出现 `!!` 就是类名与别名表不匹配；然后核对 `data.yaml` 的 `names` 顺序与标签文件里的类索引是否一致（官方分割数据集文档明确要求两者一致）。别去调 `conf`，那只会把错配藏得更深。

**Q4：`best.pt` 和 `last.pt` 该用哪个？** 用 `best.pt`。官方 Train 文档说明前者是最佳验证 fitness 的 checkpoint，后者是最新 epoch、用于恢复中断训练。这里有一个容易混的点：`resume` 用 `last.pt`，推理用 `best.pt`，两者目的不同，别因为目录里只看到两个文件就随手挑一个。

**Q5：分割权重比检测权重多给什么？** 多给掩码。官方 [Segment 文档](https://docs.ultralytics.com/tasks/segment/) 说明 `result.masks.data` 是 `(N,H,W)` 的二值掩码、`masks.xy` 给多边形；掩码质心可以直接当抓取点，比框中心更贴近不规则物体的实际重心。代价是标注要画多边形、每行至少 3 个点，且框数与多边形数不一致会被拒绝加载。

**Q6：TensorRT engine 能不能从一台机器拷到另一台？** 不能当作可移植格式。官方 TensorRT 集成文档明确 engine 是硬件与运行时相关的，绑定 GPU 型号、TensorRT 版本和 JetPack 版本，最好在部署 GPU 或同型号同版本环境重建。我这台机器没有 GPU 驱动，导出这步没有实测，只核对了官方口径，所以清单第 7 步特意标成「对账：记录版本」。

## 结论

把类别身份从索引改成名字，再用一次权重体检和 33 项离线自检把这条契约钉死，是自训练权重接入下游管线时最省事的做法。适用边界要写清楚：本文所有帧率、行数与自检数字都来自零依赖占位基线，没有验证任何模型的精度，也没有实跑 TensorRT 导出；如果你的机器上已经有 GPU 和权重，跳过第 1、2 步，但第 5、6 步别省。

顺带一提，站内那篇 [构建成功也可能验错目录：Astro 发布脚本的 outDir 对账陷阱](/coding/BLOG_ASTRO_OUTDIR_VERIFY/) 讲的和这件事是同一类毛病：验收动作看着通过，验的却不是真正要交付的对象。欢迎在评论区贴出你遇到的类别名错配现场，尤其是「不报错但全错」的那种。

## 延伸阅读

站内：[只用 OpenCV 做多目标跟踪：从 CSRT 到 ID 生命周期](/coding/BLOG_OPENCV_MOT/)、[构建成功也可能验错目录：Astro 发布脚本的 outDir 对账陷阱](/coding/BLOG_ASTRO_OUTDIR_VERIFY/)。

官方文档（2026-12-12 核对）：[Ultralytics Predict](https://docs.ultralytics.com/modes/predict/)、[Train](https://docs.ultralytics.com/modes/train/)、[Export](https://docs.ultralytics.com/modes/export/)、[Instance Segmentation](https://docs.ultralytics.com/tasks/segment/)、[YOLO11](https://docs.ultralytics.com/models/yolo11/)、[YOLO-World](https://docs.ultralytics.com/models/yolo-world/)、[Track](https://docs.ultralytics.com/modes/track/)、[Results 参考](https://docs.ultralytics.com/reference/engine/results/)、[分割数据集](https://docs.ultralytics.com/datasets/segment/)、[TensorRT 集成](https://docs.ultralytics.com/integrations/tensorrt/)、[Ultralytics License](https://www.ultralytics.com/license)、[官方仓库](https://github.com/ultralytics/ultralytics)、[OpenCV Contour Features](https://docs.opencv.org/4.x/dd/d49/tutorial_py_contour_features.html)、[Python json](https://docs.python.org/3/library/json.html)、[NVIDIA TensorRT 生态](https://docs.nvidia.com/deeplearning/tensorrt/latest/architecture/architecture-overview.html)。
