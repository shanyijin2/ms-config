import fse from 'fs-extra';
import path from 'path';

import { getNodePaths, nodeCachePath, nodeGlobalPath, nodeVersions } from './config';
import { info } from '../logger';
import Table from 'cli-table';

export function list() {
  const table = new Table({
    head: ['command(current)', 'command(global)', 'version', 'installed'],
    colWidths: [24, 28, 16, 14]
  });

  Object.keys(nodeVersions)
    .sort((a, b) => parseInt(b) - parseInt(a))
    .forEach((version) => {
      const ver = nodeVersions[version].version;
      const tag = nodeVersions[version].tag;
      const filePath = path.join(nodeCachePath, ver + '-' + tag);
      const simpleName = version.replace(/^v/, '');
      table.push([
        `cloud-cli node ${simpleName}`,
        `cloud-cli node ${simpleName} -g`,
        ver,
        fse.existsSync(filePath) ? 'yes' : 'no'
      ]);
    });
  const isRunning = fse.existsSync(path.join(nodeGlobalPath, 'node.exe'));
  info('MS CLI 全局 Node 功能：' + (isRunning ? '已开启' : '已关闭'));
  info('当前版本：' + process.version);
  if (!isRunning) {
    info('当前生效的源：' + getNodePaths()[0]);
  }
  info('支持的 Node 版本如下：');
  console.log(table.toString());
}
