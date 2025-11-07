import os from 'os';
import path from 'path';

// 缓存根目录
export const cacheRootName = '.cloud-cli';
export const cacheRootPath = path.resolve(os.homedir(), '.cloud-cli');
// 缓存临时文件目录
export const cacheTmpPath = path.join(cacheRootPath, 'tmp');

// cli-resource 仓库的 token
export const resourceToken = 'uaiBwYCwB9Tu1FYsahGS';

// cli-resource 仓库 base url
export function getResourceUrl(resourcePath: string) {
  resourcePath = resourcePath.replace(/^\//, '');
  return `https://codelab.msxf.com/api/v4/projects/1092/repository/files/${encodeURIComponent(
    resourcePath
  )}/raw?ref=master`;
}
