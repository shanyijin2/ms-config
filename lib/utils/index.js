const ora = require('ora');
/**
 * 控制台动画展示
 * @param {promises} fn promises函数
 * @param {string} message 提示信息
 * @param  {...any} args promises函数更多参数
 */
export async function wrapLoading(fn, message, ...args) {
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
}