const ora = require('ora');
const pkg = require('../../package.json');
const chalk = require('chalk');
const { execSync } = require('child_process');

/**
 * 控制台动画展示
 * @param {promises} fn promises函数
 * @param {string} message 提示信息
 * @param  {...any} args promises函数更多参数
 */
const wrapLoading = async (fn, message, ...args) => {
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
const MsVersions = `${chalk.hex('rgb(66,179,194)')('info')}  - ${chalk.hex(
  '#DEADED'
)(pkgVersions)}`;

// 继承 umi-core
const execUmiCommand = (command) => {
  execSync(`npx umi ${command}`, { stdio: 'inherit' });
};

module.exports = {
  MsVersions: MsVersions,
  wrapLoading: wrapLoading,
  execUmiCommand: execUmiCommand,
};
