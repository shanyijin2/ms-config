import chalk from 'chalk';
import program from 'commander';
import figlet from 'figlet';
import { createProjectFn } from './create';
import { checkNamingFn } from './utils/checkNaming';
import { deleteFiles, execUmiCommand, jestCommand, MsVersions } from './utils/index';
import { DEFAULT_JSCPD_CONFIG, jecpdCommand } from './utils/jscpd';
import { verifyCommitFn } from './utils/verifyCommit';

process.env.DID_YOU_KNOW = 'none';

/**
 * 监听help
 */
program.on('--help', () => {
  console.log(
    '\r\n' +
      chalk.magenta(
        figlet.textSync('m s x f', {
          font: 'Ghost',
          horizontalLayout: 'default',
          verticalLayout: 'default',
          width: 80,
          whitespaceBreak: true
        })
      )
  );
});

/**
 * 版本号信息
 */
program.version(`v${require('../package.json').version}`).usage('<command> [option]');

/**
 * 编译启动
 */
program
  .command('dev')
  .description(chalk.magenta('Start development server'))
  .action(() => {
    console.log(MsVersions);
    execUmiCommand('dev');
  });

/**
 * 编译构建
 */
program
  .command('build')
  .description(chalk.magenta('Build the project'))
  .action(() => {
    execUmiCommand('build');
  });

/**
 * 死代码检测
 */
program
  .command('deadcode')
  .description(chalk.cyan('检测死代码'))
  .action(() => {
    execUmiCommand('deadcode');
  });

/**
 * commit 校验
 */
program
  .command('verify-commit <message...>')
  .description(chalk.cyan('commit message 校验'))
  .action((args) => {
    verifyCommitFn(args);
  });

/**
 * commit 校验
 */
program
  .command('check-naming')
  .description(chalk.cyan('文件命名检测'))
  .action(() => {
    checkNamingFn();
  });

/**
 * 文件生成，参考umi
 */
program
  .command('generate')
  .alias('g')
  .description(chalk.cyan('文件生成，参考umi'))
  .action(() => {
    execUmiCommand('generate');
  });

/**
 * mfsu
 */
program
  .command('mfsu <name>')
  .description(chalk.cyan('执行 mfsu'))
  .option('-a, --all', '删除所有缓存')
  .action((name, options) => {
    if (name && options?.all) {
      execUmiCommand(`mfsu ${name} --all`);
    } else {
      execUmiCommand(`mfsu ${name}`);
    }
  });

/**
 * lint检查
 */
program
  .command('lint')
  .description(chalk.cyan('lint检查'))
  .action(() => {
    execUmiCommand('lint');
  });

/**
 * 测试
 */
program
  .command('test [args...]')
  .description(chalk.cyan('运行测试用例'))
  .action((args) => {
    jestCommand(args);
  });

/**
 * 升级
 */
program
  .command('setup')
  .description(chalk.cyan('项目升级'))
  .action(() => {
    execUmiCommand('setup');
  });

/**
 * 重复代码检测
 */
program
  .command('jscpd')
  .option(
    '--threshold <value>',
    'Duplication threshold as a percentage',
    Number,
    DEFAULT_JSCPD_CONFIG.threshold
  )
  .option(
    '--format <format>',
    'Comma-separated list of format to detect',
    (value) => value.split(','),
    DEFAULT_JSCPD_CONFIG.format
  )
  .description(chalk.cyan('重复代码检测'))
  .action((args) => {
    jecpdCommand(args);
  });

/**
 * 预览
 */
program
  .command('preview')
  .description(chalk.cyan('预览dist文件'))
  .action(() => {
    execUmiCommand('preview');
  });

/**
 * 清除缓存
 */
program
  .command('clean')
  .description(chalk.cyan('清空 node_modules, yarn.lock, and pnpm.lock files (if present)'))
  .action(() => {
    deleteFiles();
  });

/**
 * 像 node 运行 js 一样来运行 TypeScript 和 ESM 文件
 */
program
  .command('run')
  .description(chalk.cyan('运行 TypeScript 和 ESM 文件'))
  .action(() => {
    execUmiCommand('run');
  });

/**
 * 创建项目模板
 */
program
  .command('create <app-name>')
  .alias('c')
  .description(chalk.cyan('新建项目'))
  .option('-f, --force', '覆盖目标目录（如果存在）') // 是否强制创建，当文件夹已经存在
  .action((name: string, options) => {
    createProjectFn(name, options); // 在 createProjectFn 中执行创建任务
  });

/**
 * 解析用户执行命令传入参数
 */
program.parse(process.argv);
