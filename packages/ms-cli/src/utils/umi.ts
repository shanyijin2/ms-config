import chalk from 'chalk';
import { execSync } from 'child_process';

// 继承 umi-core
const execUmiCommand = (command: string, options?: string[]) => {
  try {
    const countOptions = options?.join(' ');
    // 子进程  stdio: 'inherit' 继承父进程
    console.log(command, countOptions, '++++++++');
    execSync(`npx umi ${command} ${countOptions}`, { stdio: 'inherit' });
  } catch (error) {
    console.error(chalk.hex('#e4da65')('执行命令失败'));
    process.exit(1); // 使用1作为退出码，通常代表错误发生
  }
};

export { execUmiCommand };
