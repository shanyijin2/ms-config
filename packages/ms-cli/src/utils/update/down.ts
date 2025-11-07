import fs from 'fs-extra';
import inquirer from 'inquirer';
import path from 'path';
import { targetDir } from '.';
import { downloadGitRepoAsync, userSimpleSelectedFrame, wrapLoading } from '../common';
import { done, error, wait } from '../logger';

const TEMPLATE_URL = `${userSimpleSelectedFrame.react.downloadUrl}#ms-template-bfe`;

export async function downUpdateFile() {
  // 前置检查
  if (fs.existsSync(targetDir)) {
    // 询问用户是否确定要覆盖
    const { action } = await inquirer.prompt([
      {
        name: 'action',
        type: 'list',
        message: '目录已存在，选择操作:',
        choices: [
          {
            name: '覆盖',
            value: 'overwrite'
          },
          {
            name: '退出',
            value: false
          }
        ]
      }
    ]);
    if (!action) {
      return;
    } else if (action === 'overwrite') {
      // 移除已存在的目录
      wait(`Removing...`);
      await fs.remove(targetDir);
    }
  }

  return new Promise((resolve, reject) => {
    wrapLoading(
      downloadGitRepoAsync, // 远程下载方法
      'Waiting for file write...', // 加载提示信息
      TEMPLATE_URL, // 参数1: 下载地址
      path.resolve(process.cwd(), targetDir), // 参数2: 创建位置
      { clone: true }
    )
      .then(() => {
        done('更新文件已下载到当前目录。');
        resolve('更新文件已下载到当前目录。');
      })
      .catch(() => {
        error(`下载失败`);
        reject(`下载失败`);
      });
  });
}
