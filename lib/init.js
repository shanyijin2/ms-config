const program = require('commander');

const chalk = require('chalk');

const figlet = require('figlet');

program
  .command('create <app-name>')
  .alias('c')
  .description('新建项目')
  .option('-f, --force', '覆盖目标目录（如果存在）') // 是否强制创建，当文件夹已经存在
  .action((name, options) => {
    require('./create.js')(name, options); // 在 create.js 中执行创建任务
  });

program
  // 配置版本号信息
  .version(`v${require('../package.json').version}`)
  .usage('<command> [option]');

program.on('--help', () => {
  console.log(
    '\r\n' +
      figlet.textSync('m s x f', {
        font: 'Ghost',
        horizontalLayout: 'default',
        verticalLayout: 'default',
        width: 80,
        whitespaceBreak: true,
      })
  );
  console.log(
    `\r\nRun ${chalk.cyan(
      `msxf <command> --help`
    )} for detailed usage of given command\r\n`
  );
});

program.command('page <app-name>').action((name, options) => {
  require('./create.js')(name, options); // 在创建新的页面
});

// 解析用户执行命令传入参数
program.parse(process.argv);
