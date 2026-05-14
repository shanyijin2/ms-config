import chalk from 'chalk';
import { execSync } from 'child_process';

const defaultParams = ['--colors', '--collectCoverage'];

/**
 * 继承 jest
 * @param options
 */
const jestCommand = (options: string[]) => {
  try {
    // 子进程  stdio: 'inherit' 继承父进程
    const countOptions = [...defaultParams, ...options];
    execSync(`npx jest ${countOptions.join(' ')}`, {
      stdio: 'inherit'
    });
  } catch (error) {
    console.error(chalk.hex('#e4da65')('测试执行失败'));
    process.exit(1); // 使用1作为退出码，通常代表错误发生
  }
};

export { jestCommand };
