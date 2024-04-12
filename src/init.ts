import chalk from 'chalk';
import program from 'commander';
import figlet from 'figlet';
import { createProjectFn } from './create';
import { deleteFiles, execUmiCommand, jestCommand, MsVersions } from './utils/index';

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
  .description('Start development server')
  .action(() => {
    console.log(MsVersions);
    execUmiCommand('dev');
  });

/**
 * 编译构建
 */
program
  .command('build')
  .description('Build the project')
  .action(() => {
    execUmiCommand('build');
  });

/**
 * 死代码检测
 */
program
  .command('deadcode')
  .description('the project deadcode')
  .action(() => {
    execUmiCommand('deadcode');
  });

/**
 * 编译构建
 */
program
  .command('build')
  .description('Build the project')
  .action(() => {
    execUmiCommand('build');
  });

/**
 * commit 校验
 */
program
  .command('verify-commit')
  .description('代码提交校验')
  .action(() => {
    execUmiCommand('verify-commit');
  });

/**
 * 文件生成，参考umi
 */
program
  .command('generate')
  .alias('g')
  .description('文件生成，参考umi')
  .action(() => {
    execUmiCommand('generate');
  });

/**
 * mfsu
 */
program
  .command('mfsu <name>')
  .description('开启mfsu')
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
  .description('lint检查')
  .action(() => {
    execUmiCommand('lint');
  });

/**
 * 测试
 */
program
  .command('test [args...]')
  .description('Run Jest tests with specified arguments')
  .action((args) => {
    jestCommand(args);
  });

/**
 * 升级
 */
program
  .command('setup')
  .description('update the project')
  .action(() => {
    execUmiCommand('setup');
  });

/**
 * 预览
 */
program
  .command('preview')
  .description('preview the project')
  .action(() => {
    execUmiCommand('preview');
  });

/**
 * 清除缓存
 */
program
  .command('clean')
  .description('Delete node_modules, yarn.lock, and pnpm.lock files (if present)')
  .action(() => {
    deleteFiles();
  });

/**
 * 像 node 运行 js 一样来运行 TypeScript 和 ESM 文件
 */
program
  .command('run')
  .description('run the code')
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
