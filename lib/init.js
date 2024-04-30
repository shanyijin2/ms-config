"use strict";

var _chalk = _interopRequireDefault(require("chalk"));
var _commander = _interopRequireDefault(require("commander"));
var _figlet = _interopRequireDefault(require("figlet"));
var _create = require("./create");
var _checkNaming = require("./utils/checkNaming");
var _index = require("./utils/index");
var _jscpd = require("./utils/jscpd");
var _verifyCommit = require("./utils/verifyCommit");
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
process.env.DID_YOU_KNOW = 'none';
/**
 * 监听help
 */
_commander.default.on('--help', function () {
  console.log('\r\n' + _chalk.default.magenta(_figlet.default.textSync('m s x f', {
    font: 'Ghost',
    horizontalLayout: 'default',
    verticalLayout: 'default',
    width: 80,
    whitespaceBreak: true
  })));
});
/**
 * 版本号信息
 */
_commander.default.version("v".concat(require('../package.json').version)).usage('<command> [option]');
/**
 * 编译启动
 */
_commander.default.command('dev').description(_chalk.default.magenta('Start development server')).action(function () {
  console.log(_index.MsVersions);
  (0, _index.execUmiCommand)('dev');
});
/**
 * 编译构建
 */
_commander.default.command('build').description(_chalk.default.magenta('Build the project')).action(function () {
  (0, _index.execUmiCommand)('build');
});
/**
 * 死代码检测
 */
_commander.default.command('deadcode').description(_chalk.default.cyan('检测死代码')).action(function () {
  (0, _index.execUmiCommand)('deadcode');
});
/**
 * commit 校验
 */
_commander.default.command('verify-commit <message...>').description(_chalk.default.cyan('commit message 校验')).action(function (args) {
  (0, _verifyCommit.verifyCommitFn)(args);
});
/**
 * commit 校验
 */
_commander.default.command('check-naming').description(_chalk.default.cyan('文件命名检测')).action(function () {
  (0, _checkNaming.checkNamingFn)();
});
/**
 * 文件生成，参考umi
 */
_commander.default.command('generate').alias('g').description(_chalk.default.cyan('文件生成，参考umi')).action(function () {
  (0, _index.execUmiCommand)('generate');
});
/**
 * mfsu
 */
_commander.default.command('mfsu <name>').description(_chalk.default.cyan('执行 mfsu')).option('-a, --all', '删除所有缓存').action(function (name, options) {
  if (name && (options === null || options === void 0 ? void 0 : options.all)) {
    (0, _index.execUmiCommand)("mfsu ".concat(name, " --all"));
  } else {
    (0, _index.execUmiCommand)("mfsu ".concat(name));
  }
});
/**
 * lint检查
 */
_commander.default.command('lint').description(_chalk.default.cyan('lint检查')).action(function () {
  (0, _index.execUmiCommand)('lint');
});
/**
 * 测试
 */
_commander.default.command('test [args...]').description(_chalk.default.cyan('运行测试用例')).action(function (args) {
  (0, _index.jestCommand)(args);
});
/**
 * 升级
 */
_commander.default.command('setup').description(_chalk.default.cyan('项目升级')).action(function () {
  (0, _index.execUmiCommand)('setup');
});
/**
 * 重复代码检测
 */
_commander.default.command('jscpd').option('--threshold <value>', 'Duplication threshold as a percentage', Number, _jscpd.DEFAULT_JSCPD_CONFIG.threshold).option('--format <format>', 'Comma-separated list of format to detect', function (value) {
  return value.split(',');
}, _jscpd.DEFAULT_JSCPD_CONFIG.format).description(_chalk.default.cyan('重复代码检测')).action(function (args) {
  (0, _jscpd.jecpdCommand)(args);
});
/**
 * 预览
 */
_commander.default.command('preview').description(_chalk.default.cyan('预览dist文件')).action(function () {
  (0, _index.execUmiCommand)('preview');
});
/**
 * 清除缓存
 */
_commander.default.command('clean').description(_chalk.default.cyan('清空 node_modules, yarn.lock, and pnpm.lock files (if present)')).action(function () {
  (0, _index.deleteFiles)();
});
/**
 * 像 node 运行 js 一样来运行 TypeScript 和 ESM 文件
 */
_commander.default.command('run').description(_chalk.default.cyan('运行 TypeScript 和 ESM 文件')).action(function () {
  (0, _index.execUmiCommand)('run');
});
/**
 * 创建项目模板
 */
_commander.default.command('create <app-name>').alias('c').description(_chalk.default.cyan('新建项目')).option('-f, --force', '覆盖目标目录（如果存在）') // 是否强制创建，当文件夹已经存在
.action(function (name, options) {
  (0, _create.createProjectFn)(name, options); // 在 createProjectFn 中执行创建任务
});
/**
 * 解析用户执行命令传入参数
 */
_commander.default.parse(process.argv);