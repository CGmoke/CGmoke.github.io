// 临时补丁：文件系统不支持 copy_file_range 时，把 copyFileSync 降级为读写拷贝
const fs = require('fs');
const FALLBACK = new Set(['EPERM', 'ENOSYS', 'EXDEV', 'EINVAL']);
const originalCopyFileSync = fs.copyFileSync;
fs.copyFileSync = function (src, dest, mode) {
  try {
    return originalCopyFileSync.call(fs, src, dest, mode);
  } catch (err) {
    if (err && FALLBACK.has(err.code)) {
      fs.writeFileSync(dest, fs.readFileSync(src));
      return undefined;
    }
    throw err;
  }
};
const originalCopyFile = fs.promises.copyFile;
fs.promises.copyFile = async function (src, dest, mode) {
  try {
    return await originalCopyFile.call(fs.promises, src, dest, mode);
  } catch (err) {
    if (err && FALLBACK.has(err.code)) {
      fs.promises.writeFile(dest, await fs.promises.readFile(src));
      return undefined;
    }
    throw err;
  }
};
