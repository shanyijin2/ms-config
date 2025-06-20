import { EventEmitter } from 'events';
import fse from 'fs-extra';
import path from 'path';

import { cacheRootPath, cacheTmpPath, getResourceUrl, resourceToken } from './config';
import { error } from '../logger';
import loading from '../loading';
import { downloadFile, DownloadFileProgress, unzipFile } from './config/shared';

export interface DownloadFileOptions {
  // 在 cli-resource 仓库中的路径
  resourcePath: string;
  // 文件名
  filename?: string;
  // 文件的目标路径
  targetDir?: string;
  // 是否展示 progress bar
  progressBar?: boolean;
  // 是否解压
  unzip?: boolean;
}

export class CacheManager extends EventEmitter {
  private module = ''; // 每个子包会成为一个独立的分区，module 作为标识
  private rootPath = ''; // 根目录
  private modulePath = ''; // 模块子目录

  /**
   * 管理 CLI 缓存
   *
   * @param {string} module - 模块名，用于缓存根目录下分区
   * 目录:
   * .cloud-cli
   *    node
   *    tmp
   *    voscode
   */
  constructor(module: string) {
    super();
    this.module = module;
    this.rootPath = cacheRootPath;
    this.modulePath = path.resolve(this.rootPath, this.module);
    this.init();
  }

  private init() {
    fse.ensureFile(path.join(this.modulePath, 'config.json'));
  }

  public getRootPath(): string {
    return this.rootPath;
  }

  public getPath() {
    return this.modulePath;
  }

  public getTmpPath() {
    return cacheTmpPath;
  }

  public downloadFile(options: DownloadFileOptions) {
    try {
      const { resourcePath, progressBar = true, unzip } = options;
      let { filename, targetDir = '' } = options;
      targetDir = path.join(this.modulePath, targetDir);
      filename = filename || resourcePath?.replace(/(.+)\/(.+)$/, '$2');
      downloadFile({
        url: getResourceUrl(resourcePath),
        targetDir,
        filename,
        token: resourceToken,
        progressBar,
        onstart: () => {
          this.emit('download:start', options);
        },
        onend: (destFilePath?: string) => {
          if (unzip && destFilePath) {
            this.emit('unzip:start');
            loading.start('解压文件...');
            unzipFile(destFilePath, targetDir)
              .then(() => {
                loading.stop();

                this.emit('unzip:success');
                this.emit('download:success', options, destFilePath);
              })
              .catch((_err: any) => {
                loading.stop();
                error('解压失败');

                this.emit('unzip:error', _err);
                this.emit('download:error', _err);
              });
          } else {
            this.emit('download:success', options, destFilePath);
          }
        },
        onerror: (err: Error) => {
          this.emit('download:error', err);
        },
        onprogress: (progressData: DownloadFileProgress) => {
          this.emit('download:progress', options, progressData);
        }
      });
    } catch (_error) {
      error('下载失败...');
    }
  }

  public hasFile(...filePath: string[]) {
    const fullPath = path.join(this.modulePath, ...filePath);
    return fse.existsSync(fullPath);
  }

  public hasUpdate(filename: string) {
    const cacheNodePath = path.join(this.modulePath, filename, 'node.exe'); // 寻找文件夹下面的 node 文件
    if (!fse.existsSync(cacheNodePath)) {
      return true; // 需要更新
    }
    return false;
    // node 压缩包中有 tag1 这类文件，用来标识文件版本
    // let tag;
    // for (const i in nodeVersions) {
    //   const obj = nodeVersions[i];
    //   if (obj.filename === filename) {
    //     tag = obj.tag;
    //   }
    // }
    // const cachePath = path.join(this.modulePath, filename);
    // // 如果目录不存在，则需要更新
    // if (!fse.existsSync(cachePath)) {
    //   return true; // 更新
    // } else if (tag) {
    //   const tagPath = path.join(cachePath, tag);
    //   // 兼容老用户本地版本默认没有 tag 文件，主动创建
    //   if (tag === 'tag0') {
    //     if (!fse.existsSync(tagPath)) {
    //       fse.writeFileSync(tagPath, ''); // 创建 tag0 文件
    //     }
    //     return false; // tag0 不更新，兼容老用户本地存在旧文件
    //   } else if (!fse.existsSync(tagPath)) {
    //     // 如果目录存在，但是 tag 文件不存在，则更新
    //     return true; // 更新
    //   }
    // }
    // return false;
  }
}
