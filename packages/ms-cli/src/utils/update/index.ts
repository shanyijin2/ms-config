import { execSync } from 'child_process';
import fs from 'fs-extra';
import inquirer from 'inquirer';
import path from 'path';
import { done, error, info, warn } from '../logger';
import { configFiles, filesToClean } from './config';
import { downUpdateFile } from './down';

// 当前执行路径
const cwd = process.cwd();
// 模板名称
const TEMPLATE = 'TEMPLATE';
// 模板路径
const tempPath = cwd + `/${TEMPLATE}`;
// 模板文件
export const targetDir = path.join(cwd, TEMPLATE);

async function clean(message: string) {
  if (fs.existsSync(targetDir)) {
    await fs.remove(targetDir);
    done(message);
  }
}

// 版本更新函数
function versionsRenew() {
  const tempPkg = JSON.parse(fs.readFileSync(`${tempPath}/package.json`, 'utf8'));
  const updatePkgPath = `${cwd}/package.json`;
  const updatePkg = JSON.parse(fs.readFileSync(updatePkgPath, 'utf8'));
  if (updatePkg?.dependencies && tempPkg?.dependencies) {
    updatePkg.dependencies = {
      ...updatePkg.dependencies,
      '@msxf/antd-ms': tempPkg?.dependencies['@msxf/antd-ms'],
      '@msxf/umiconfig': tempPkg?.dependencies['@msxf/umiconfig']
    };
    // 美化格式
    const result = JSON.stringify(updatePkg, null, 2);
    fs.writeFileSync(updatePkgPath, result, 'utf-8');
  } else {
    error('文件解析异常...');
  }
}

export async function updateProjectFn() {
  await downUpdateFile();

  const { action } = await inquirer.prompt([
    {
      name: 'action',
      type: 'list',
      message: '更新类型:',
      choices: [
        {
          name: '版本更新@msclould',
          value: 'update'
        },
        {
          name: '升级pnpm',
          value: 'pnpm'
        }
      ]
    }
  ]);

  // 版本升级到稳定版本
  if (action === 'update') {
    versionsRenew();
    clean('已完成更新');
    return;
  } else if (action === 'pnpm') {
    // 先升级版本
    versionsRenew();
    // 1. 清除当前工作目录下的 .npmrc, .yarnrc, yarn.lock 文件（如果有）。
    for await (const file of filesToClean) {
      const filePath = path.join(cwd, file);
      try {
        await fs.access(filePath);
        await fs.unlink(filePath);
        info(`Deleted ${file}`);
      } catch (err: any) {
        if (err.code === 'ENOENT') {
          warn(`${file} does not exist`);
        } else {
          throw err; // rethrow other errors
        }
      }
    }

    // 3. 将模板路径下的配置文件复制到当前工作目录，如果目标文件存在则覆盖，不存在则创建。
    for await (const file of configFiles) {
      const sourceFilePath = path.join(tempPath, file);
      const destinationFilePath = path.join(cwd, file);
      try {
        await fs.access(sourceFilePath);
        await fs.copyFile(sourceFilePath, destinationFilePath);
        info(`Copied: ${file}`);
      } catch (err: any) {
        if (err.code === 'ENOENT') {
          warn(`File ${sourceFilePath} does not exist`);
        } else {
          throw err; // rethrow other errors
        }
      }
    }
    await clean('更新完成');
    // 是否需要安装依赖
    const { install } = await inquirer.prompt([
      {
        name: 'install',
        type: 'list',
        message: '依赖安装:',
        choices: [
          {
            name: '是',
            value: true
          },
          {
            name: '否',
            value: false
          }
        ]
      }
    ]);

    if (install) {
      try {
        execSync('pnpm install', {
          stdio: 'inherit'
        });
      } catch (err: any) {
        error('安装失败');

        console.log(err?.message);
        process.exit(1); // 使用1作为退出码，通常代表错误发生
      }
    } else {
      process.exit(0); // 使用1作为退出码，通常代表错误发生
    }
  }
}
