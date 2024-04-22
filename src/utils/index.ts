import chalk from 'chalk';
import type { ExecSyncOptionsWithBufferEncoding } from 'child_process';
import { execSync } from 'child_process';
import fs from 'fs';
import ora from 'ora';
import path from 'path';
// @ts-ignore
import pkg from '../../package.json';

/**
 * 控制台动画展示
 * @param {promises} fn promises函数
 * @param {string} message 提示信息
 * @param  {...any} args promises函数更多参数
 */
const wrapLoading = async (fn: Function, message: string, ...args: any) => {
  const spinner = ora(message);
  spinner.start();

  try {
    // 执行传入方法 fn
    const result = await fn(...args);
    // 状态为修改为成功
    spinner.succeed();
    return result;
  } catch (error) {
    // 状态为修改为失败
    spinner.fail('Request failed, refetch ...');
  }
};

/**
 * 当前版本
 */
const pkgVersions = `ms-cli V${pkg.version}`;
const MsVersions = `${chalk.hex('rgb(66,179,194)')('info')}  - ${chalk.hex('#DEADED')(
  pkgVersions
)}`;

// 继承 umi-core
const execUmiCommand = (command: string, options?: ExecSyncOptionsWithBufferEncoding) => {
  try {
    execSync(`npx umi ${command}`, { stdio: 'inherit', ...options });
  } catch (error) {
    console.error(chalk.hex('#e4da65')('执行命令失败'));
    process.exit(1); // 使用1作为退出码，通常代表错误发生
  }
};

// 继承 jest
const jestCommand = (options?: any) => {
  try {
    execSync(`npx jest ${options.join(' ')}`, {
      stdio: 'inherit'
    });
  } catch (error) {
    console.error(chalk.hex('#e4da65')('测试执行失败'));
    process.exit(1); // 使用1作为退出码，通常代表错误发生
  }
};

// 清除文件
const deleteFiles = () => {
  const filesToClean = ['node_modules', 'yarn.lock', 'pnpm.lock'];

  filesToClean.forEach((filePath) => {
    const resolvedPath = path.resolve(filePath);
    try {
      const stats = fs.lstatSync(resolvedPath);
      if (stats.isFile() || stats.isSymbolicLink()) {
        fs.unlinkSync(resolvedPath);
        console.log(`Deleted file: ${resolvedPath}`);
      } else if (stats.isDirectory()) {
        fs.rmSync(resolvedPath, { recursive: true });
        console.log(`Deleted directory: ${resolvedPath}`);
      } else {
        console.warn(`Skipped unknown file type: ${resolvedPath}`);
      }
    } catch (error: any) {
      if (error.code !== 'ENOENT') {
        console.error(`Error deleting file: ${resolvedPath}`, error);
      }
    }
  });
};

export { MsVersions, wrapLoading, execUmiCommand, jestCommand, deleteFiles };
