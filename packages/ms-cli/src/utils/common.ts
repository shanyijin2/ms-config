import chalk from 'chalk';
import ora from 'ora';
// @ts-ignore
import pkg from '../../package.json';
// @ts-ignore
import downloadGitRepo from 'download-git-repo'; // 本身不支持 Promise
import util from 'util'; // Promise
/**
 * 当前版本
 */
const pkgVersion = `v${pkg.version}`;

const chalkVersion = chalk.hex('#DEADED')(`cloud-cli ${pkgVersion}`);

const MsVersions = `${chalk.hex('rgb(66,179,194)')('info')}  - ${chalkVersion}`;

/**
 * 仓库异步下载
 */
const downloadGitRepoAsync = util.promisify(downloadGitRepo);

/**
 * 仓库地址
 */
const userSimpleSelectedFrame = {
  react: {
    downloadUrl: `direct:https://codelab.msxf.com/public-repo/project.git`
  },
  vue: {
    downloadUrl: `direct:https://gitlab.msxf.com//platform-arch/dev1/project.git`
  }
};

/**
 * 控制台动画展示
 * @param {Promise} fn promises函数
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
    spinner.fail('failed, refetch ...');
  }
};

export { MsVersions, downloadGitRepoAsync, pkgVersion, userSimpleSelectedFrame, wrapLoading };
