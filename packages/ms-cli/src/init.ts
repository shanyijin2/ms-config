import chalk from 'chalk';
import { Command } from 'commander';
import figlet from 'figlet';
import { createProjectFn } from './InitialProject/create';
import { checkNamingFn } from './utils/checkNaming';
import {
  DEFAULT_JSCPD_CONFIG,
  MsVersions,
  deleteFiles,
  execUmiCommand,
  jestCommand,
  jscpdCommand,
  pkgVersion,
  updateProjectFn,
  verifyCommitFn
} from './utils/index';
import dedent from 'dedent';
import { install, list, off, on } from './utils/node';

const commander = new Command();

process.env.DID_YOU_KNOW = 'none';

/**
 * 监听help
 */
commander
  .on('--help', () => {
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
  })
  .description(chalk.cyan('Start development server'));

/**
 * 版本号信息
 */
commander.version(pkgVersion).usage('<command> [option]');

/**
 * 版本查看
 */
commander
  .command('-v')
  .description(chalk.cyan('View version'))
  .alias('v')
  .alias('-V')
  .alias('V')
  .action(() => {
    console.log(pkgVersion);
  });

/**
 * 编译启动
 */
commander
  .command('dev')
  .description(chalk.cyan('Start development server'))
  .action(() => {
    console.log(MsVersions);
    execUmiCommand('dev');
  });

/**
 * 编译构建
 */
commander
  .command('build')
  .description(chalk.cyan('Build the project'))
  .action(() => {
    execUmiCommand('build');
  });

/**
 * 死代码检测
 */
commander
  .command('deadcode')
  .description(chalk.cyan('检测死代码'))
  .action(() => {
    execUmiCommand('deadcode');
  });

/**
 * commit 校验
 */
commander
  .command('verify-commit <message...>')
  .description(chalk.cyan('commit message 校验'))
  .action((args) => {
    verifyCommitFn(args);
  });

/**
 * commit 校验
 */
commander
  .command('check-naming')
  .description(chalk.cyan('文件命名检测'))
  .action(() => {
    checkNamingFn();
  });

/**
 * 文件生成，参考umi
 */
commander
  .command('generate')
  .alias('g')
  .description(chalk.cyan('文件生成，参考umi'))
  .allowUnknownOption()
  .action((_options, command) => {
    const jestArguments = command.args;
    execUmiCommand('generate', jestArguments);
  });

/**
 * mfsu
 */
commander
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
commander
  .command('lint')
  .description(chalk.cyan('lint检查'))
  .allowUnknownOption() // 允许未知选项，这样Jest的参数就不会被 commander 解析了
  .action((_options, command) => {
    const jestArguments = command.args;
    execUmiCommand('lint', jestArguments);
  });

/**
 * 测试
 */
commander
  .command('test') // 不使用<jestArguments...>来捕获所有后续参数作为一个整体
  .description(chalk.cyan('运行测试用例'))
  .allowUnknownOption() // 允许未知选项
  .action((_options, command) => {
    const jestArguments = command.args;
    // 执行Jest命令
    jestCommand(jestArguments);
  });

/**
 * 升级
 */
commander
  .command('setup')
  .description(chalk.cyan('项目升级'))
  .action(() => {
    execUmiCommand('setup');
  });

/**
 * 重复代码检测
 */
commander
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
    jscpdCommand(args);
  });

/**
 * 预览
 */
commander
  .command('preview')
  .description(chalk.cyan('预览dist文件'))
  .allowUnknownOption() // 允许未知选项
  .action((_options, command) => {
    const jestArguments = command.args;
    execUmiCommand('preview', jestArguments);
  });

/**
 * 清除缓存
 */
commander
  .command('clean')
  .description(chalk.cyan('清空 node_modules, yarn.lock, and pnpm.lock files (if present)'))
  .action(() => {
    deleteFiles();
  });

/**
 * 像 node 运行 js 一样来运行 TypeScript 和 ESM 文件
 */
commander
  .command('run')
  .description(chalk.cyan('运行 TypeScript 和 ESM 文件'))
  .action(() => {
    execUmiCommand('run');
  });

/**
 * 创建项目模板
 */
commander
  .command('update')
  .alias('u')
  .description(chalk.cyan('项目升级'))
  .action(() => {
    updateProjectFn();
  });

/**
 * 创建项目模板
 */
commander
  .command('create <app-name>')
  .alias('c')
  .description(chalk.cyan('新建项目'))
  .option('-f, --force', '覆盖目标目录（如果存在）') // 是否强制创建，当文件夹已经存在
  .action((name: string, options) => {
    createProjectFn(name, options); // 在 createProjectFn 中执行创建任务
  });

/**
 * 切换node版本
 */
commander
  .command('node')
  .description(chalk.cyan('切换本地 Node 版本'))
  .argument('[version]', 'ms node <version>', null)
  .option('-c, --current', '仅当前窗口生效（默认）')
  .option('-g, --global', '全局生效')
  .option('--unv [unv]', '版本')
  .addHelpText(
    'after',
    dedent(`
        Commands:
          ms-cli node 16     切换当前窗口为 16 版本，-g 切换全局
          ms-cli node on     打开 MS CLI Node 功能
          ms-cli node off    关闭 MS CLI Node 功能
          ms-cli node list   查看支持的 Node 版本
      `)
  )
  .action((argv, options) => {
    switch (argv) {
      case null:
      case 'list':
        list();
        break;
      case 'off':
        off();
        break;
      case 'on':
        on();
        break;
      case 'uninstall':
        break;
      default:
        install(argv, options);
        break;
    }
  });

/**
 * 解析用户执行命令传入参数
 */
commander.parse(process.argv);
