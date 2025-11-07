import fs from 'fs';
import os from 'os';
import path from 'path';

import versions from './static/nodeVersions.json';
import { cacheRootPath } from './config';
import { execSync } from 'child_process';

export interface NodeVersionType {
  [key: string]: {
    version: string;
    resourcePath: string;
    tag: string;
  };
}

export const nodeBashBinPath = path.join(os.homedir(), 'bin');

export const nodeCmdPath = os.homedir();

export const nodeGlobalPath = path.join(os.homedir(), 'bin');

export const nodeCliConfig = 'ms_cli_config.json';

export const nodeCmdLinkFilePath = path.join(os.homedir(), 'node.exe');

export const nodeBashLinkFilePath = path.join(nodeBashBinPath, 'node.exe');

export const nodeCachePath = path.join(cacheRootPath, 'node');

export const nodeVersions: NodeVersionType = versions;

export const createVersionsFile = () => {
  console.log('createVersionsFile start');
  let str = '# 供 cloud-cli.sh 使用\n';

  for (const i in nodeVersions) {
    const item = nodeVersions[i];
    str += `${i}=${item.version}-${item.tag}\n`;
  }
  const targetPath = path.resolve(os.homedir(), '.cloud-cli');
  if (!fs.existsSync(targetPath)) {
    fs.mkdirSync(targetPath);
  }
  fs.writeFileSync(path.join(targetPath, 'nodeVersions'), str);
  console.log('createVersionsFile end');
};

export function getNodeVersion(): string {
  const res = execSync('node -v', {
    encoding: 'utf8'
  });
  return res.trim().split('\n')[0];
}

export function getNodePaths(): string[] {
  const res = execSync('where node', {
    encoding: 'utf8'
  });
  return res.trim().split('\n');
}
