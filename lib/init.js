const program = require('commander');
const chalk = require('chalk');
const figlet = require('figlet');

/**
 * 配置版本号信息
 */
program
  .version(`v${require('../package.json').version}`)
  .usage('<command> [option]');

// index.js
const { program } = require('commander');
const { execSync } = require('child_process');
function execUmiCommand(command) {
  execSync(`npx umi ${command}`, { stdio: 'inherit' });
}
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
 * 编译启动
 */
program
  .command('dev')
  .description('Start development server')
  .action(() => {
    execUmiCommand('dev');
  });

/**
 * 测试
 */
program
  .command('test')
  .description('test the project')
  .action(() => {
    execUmiCommand('test');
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

program.parse(process.argv);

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
          whitespaceBreak: true,
        })
      )
  );
});

/**
 * 创建项目模板
 */
program
  .command('create <app-name>')
  .alias('c')
  .description(chalk.cyan('新建项目'))
  .option('-f, --force', '覆盖目标目录（如果存在）') // 是否强制创建，当文件夹已经存在
  .action((name, options) => {
    require('./create.js')(name, options); // 在 create.js 中执行创建任务
  });

/**
 * 创建页面
 */
program
  .command('page <app-name>')
  .description(chalk.cyan('新建页面'))
  .option('-react', '创建react页面')
  .option('-vue', '创建vue页面')
  .action((name, options) => {
    require('./page/index.js')(name, options); // 在创建新的页面
  });

/**
 * 解析用户执行命令传入参数
 */
program.parse(process.argv);
