import { execSync } from 'child_process';
import fse from 'fs-extra';
import inquirer from 'inquirer';
import chalk from 'chalk';
import path from 'path';

import { CacheManager, cacheFactory } from './cache';
import { CommandOptions } from './commander';
import { removeNodeFiles } from './off';
import { getNodePaths, getNodeVersion, nodeGlobalPath } from './config';
import { done, error, info, warn } from '../logger';
import { getDefaultNpmGlobalPath, getNpmGlobalPath, isInGitBash } from './config/shared';

export class Installer {
  private version: string;
  private targetFileName: string;
  private resourcePath: string;
  private cacheManager: CacheManager;
  private isGlobal: boolean;

  /**
   * 安装指定版本的 node
   *
   * @param {string} version - 版本号
   * @param {string} tag - 文件更新标识
   * @param {string} resourcePath - node 安装包在 cli-source 资源仓库中的路径
   * @param {boolean} isGlobal - 默认当前窗口生效，全局指令 -g
   */
  constructor(version: string, tag: string, resourcePath: string, options: CommandOptions = {}) {
    this.version = version;
    this.targetFileName = version + '-' + tag;
    this.resourcePath = resourcePath;
    this.isGlobal = !!options.global;
    this.cacheManager = cacheFactory();
    this.initEvent();
  }

  private initEvent() {
    this.cacheManager.on('download:start', () => {
      info('检测到本地没有该版本，开始下载安装包');
    });
    this.cacheManager.on('download:success', () => {
      try {
        done('安装包下载成功');
        const oriNodePath = path.join(
          this.cacheManager.getPath(),
          this.targetFileName,
          this.targetFileName + '.zip'
        );
        fse.removeSync(oriNodePath);
        this.switchVersion();
      } catch (_error) {
        error(`cloud-cli node use ${this.isGlobal ? 'global' : 'current'}`);
        console.log(error);
      }
    });
    this.cacheManager.on('download:error', () => {
      error(this.targetFileName + ' 文件下载失败');
    });
  }

  private downloadNode() {
    try {
      const hasUpdate = this.cacheManager.hasUpdate(this.targetFileName);
      if (hasUpdate) {
        // 如果目录存在，说明是存在新的版本，需要删除原目录
        // if (this.cacheManager.hasFile(this.targetFileName)) {
        //   fse.removeSync(path.join(this.cacheManager.getPath(), this.targetFileName));
        // }
        this.cacheManager.downloadFile({
          resourcePath: this.resourcePath,
          unzip: true,
          targetDir: this.targetFileName
        });
      } else {
        this.switchVersion();
      }
    } catch (_error) {
      error(`cloud-cli node use ${this.isGlobal ? 'global' : 'current'}`);
      console.log(error);
    }
  }

  public async install() {
    if (isInGitBash()) {
      this.downloadNode();
    } else {
      if (this.isGlobal) {
        this.downloadNode();
      } else {
        const ans = await inquirer.prompt([
          {
            type: 'list',
            name: 'isGlobal',
            message: 'CMD 中仅支持全局切换 Node 版本，是否继续？',
            choices: [
              { name: '全局切换', value: true },
              { name: '退出', value: false }
            ]
          }
        ]);
        if (ans.isGlobal) {
          this.isGlobal = true;
          this.downloadNode();
        }
      }
    }
  }

  private switchVersion() {
    // Git Bash 中
    if (isInGitBash()) {
      // 由于当前窗口生效的逻辑在 packages/cli/config/cloud-cli.sh 脚本中，所以这里只处理全局模式
      if (this.isGlobal) {
        this.updateNodeLink();
        done(
          '全局切换成功，请重新打开终端验证。若版本不正确请检查 ~/.bash_profile 文件中是否有配置自动执行node'
        );
      }
    } else {
      // CMD 环境
      this.updateNodeLink();

      const currentVersion = getNodeVersion();
      if (currentVersion === this.version) {
        done(`全局切换成功，当前版本为 ${currentVersion}`);
      } else {
        const paths = getNodePaths();
        const cliNodePath = path.join(nodeGlobalPath, 'node.exe');
        console.log('\n');
        done('切换成功，请打开 Git Bash 窗口查看是否已生效');
        warn('CMD 中全局未生效，请检查环境变量优先级：');
        paths.forEach((p: string, index: number) => {
          console.log(index + 1, p === cliNodePath ? p + chalk.yellow('（MS CLI）') : p);
        });
        console.log('\n');
      }
    }
    if (this.isGlobal) {
      this.setNpmGlobal();
    }
  }

  private updateNodeLink() {
    // 先删除原来的目录
    removeNodeFiles();
    // 创建新的软链接
    execSync(
      `mklink /J %USERPROFILE%\\bin %USERPROFILE%\\.cloud-cli\\node\\${this.targetFileName}`
    );
  }

  // npm -g 安装的全局包路径，有些用户会自定义配置
  private setNpmGlobal() {
    try {
      const defaultPrefix = getDefaultNpmGlobalPath();
      const currentPrefix = getNpmGlobalPath();
      if (currentPrefix !== defaultPrefix) {
        console.log();
        done(`检测到您 npm -g 全局安装路径为自定义：${currentPrefix}`);
      }
    } catch (_error) {
      error(`npm prefix get`);
    }
  }
}
