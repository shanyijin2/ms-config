import chalk from 'chalk';
import type { ExecSyncOptionsWithBufferEncoding } from 'child_process';
import { execSync } from 'child_process';

// 继承 umi-core
const execUmiCommand = (command: string, options?: ExecSyncOptionsWithBufferEncoding) => {
  try {
    // 子进程  stdio: 'inherit' 继承父进程
    execSync(`npx umi ${command}`, { stdio: 'inherit', ...options });
  } catch (error) {
    console.error(chalk.hex('#e4da65')('执行命令失败'));
    process.exit(1); // 使用1作为退出码，通常代表错误发生
  }
};

export { execUmiCommand };
