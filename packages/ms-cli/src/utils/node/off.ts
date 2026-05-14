import fse from 'fs-extra';
import os from 'os';
// node内置的包
import path from 'path';

import { done, error } from '../logger';
import { cacheTmpPath, nodeGlobalPath } from './config';

export function removeOldCmdFile() {
  // 老版本的用户，删除 node.exe 硬链接，不能直接删除，需要移动
  const oldNodePath = path.resolve(os.homedir(), 'node.exe');
  // clog('removeOldCmdFile', fse.existsSync(oldNodePath), oldNodePath)
  try {
    if (fse.existsSync(oldNodePath)) {
      // fse.removeSync(oldNodePath);
      fse.ensureDirSync(cacheTmpPath);
      fse.renameSync(oldNodePath, path.join(cacheTmpPath, 'node.exe'));
    }
  } catch (_error) {
    error('删除失败，请手动删除 ' + oldNodePath);
    console.log(_error);
  }
}

export function removeGlobalFiles() {
  try {
    // 删除 bin 目录
    // clog('removeGlobalFiles', fse.existsSync(nodeGlobalPath))
    if (fse.existsSync(nodeGlobalPath)) {
      // 老版本
      const newTag = path.join(nodeGlobalPath, 'ms_cli_config.json');
      const nodeExe = path.join(nodeGlobalPath, 'node.exe');
      // clog('nodeExe  ', nodeExe)
      // fixed 解决连续多次切换全局node版本时报错的问题
      if (fse.existsSync(nodeExe) && !fse.existsSync(newTag)) {
        if (fse.existsSync(path.join(cacheTmpPath, 'bin'))) {
          // clog('unlinkSync')
          fse.unlinkSync(path.join(cacheTmpPath, 'bin'));
        }
        fse.ensureDirSync(cacheTmpPath);
        fse.renameSync(nodeGlobalPath, path.join(cacheTmpPath, 'bin'));
        return;
      }
      // 新版本
      fse.removeSync(nodeGlobalPath);
    }
  } catch (_error) {
    error('删除失败，请手动删除 ' + nodeGlobalPath);
  }
}

export function removeNodeFiles() {
  removeOldCmdFile();
  removeGlobalFiles();
}

export function off() {
  try {
    removeNodeFiles();
    done('已停止 MS CLI 全局 Node 功能，请重新打开终端');
  } catch (_error) {
    error('cloud-cli node off');
  }
}
