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

/**
 * 异步清理文件
 * @async
 * @function cleanFile
 * @description 遍历文件列表，检查每个文件是否存在，如果存在则删除
 */
async function cleanFile() {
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
}

/**
 * 异步地复制一个目录从源目录到目标目录。
 *
 * @param {string} sourceDir    - 源目录的路径。
 * @param {string} destinationDir    - 目标目录的路径。
 * @returns {Promise<void>}    - 当目录已被复制时，返回一个解析的promise。
 */
const copyDirectory = async (sourceDir: string, destinationDir: string) => {
  const items = await fs.readdir(sourceDir, { withFileTypes: true });

  await fs.mkdir(destinationDir, { recursive: true });

  for (const item of items) {
    const sourceItemPath = path.join(sourceDir, item.name);
    const destinationItemPath = path.join(destinationDir, item.name);

    if (item.isDirectory()) {
      await copyDirectory(sourceItemPath, destinationItemPath);
    } else {
      await fs.copyFile(sourceItemPath, destinationItemPath);
    }
  }
};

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
    // 1. 清除当前工作目录下的文件（如果有）。
    await cleanFile();
    // 2. 将模板路径下的配置文件复制到当前工作目录，如果目标文件存在则覆盖，不存在则创建。
    for (const entry of configFiles) {
      const sourceEntryPath = path.join(tempPath, entry);
      const destinationEntryPath = path.join(cwd, entry);
      try {
        const stats = await fs.stat(sourceEntryPath);
        if (stats.isFile()) {
          await fs.copyFile(sourceEntryPath, destinationEntryPath);
          info(`Copied: ${entry} `);
        } else if (stats.isDirectory()) {
          await copyDirectory(sourceEntryPath, destinationEntryPath);
          info(`Copied: ${entry} `);
        } else {
          info(`${sourceEntryPath} is neither a file nor a directory`);
        }
      } catch (err: any) {
        if (err.code === 'ENOENT') {
          warn(`File ${sourceEntryPath} does not exist`);
          console.log(`File or directory ${sourceEntryPath} does not exist`);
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
