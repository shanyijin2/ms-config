import chalk from 'chalk';
import { execSync } from 'child_process';

// 仅检测src下的文件
const JS_CPD_PATH = 'src/';

const DEFAULT_JSCPD_CONFIG = {
  absolute: true,
  gitignore: true,
  ignore: [
    '**/.git',
    '**/*.svg',
    '**/node_modules',
    '**/public',
    '**/.husky',
    '**/dist',
    '**/.umi',
    '**/.umi-production'
  ],
  format: [
    'javascript',
    'typescript',
    'less',
    'css',
    'sass',
    'scss',
    'json',
    'jsx',
    'tsx',
    'markdown'
  ],
  reporters: ['html', 'console', 'badge'],
  // 最小代码行数
  minLines: 10,
  threshold: 5
};

// 代码重复度检测 jscpd
const jecpdCommand = (options?: any) => {
  try {
    const finalConfig = {
      ...DEFAULT_JSCPD_CONFIG,
      format: options?.format, // 使用用户指定的语言列表
      threshold: options?.threshold // 使用用户指定的阈值
    };
    const jscpdCommand = `npx jscpd --absolute --gitignore --min-lines  ${
      finalConfig.minLines
    } --ignore ${finalConfig.ignore.join(',')} --reporters ${finalConfig.reporters.join(
      ','
    )} --format ${finalConfig.format.join(',')} --threshold ${
      finalConfig.threshold
    } --output ./msCheck/report/ --verbose ${JS_CPD_PATH}`;
    execSync(jscpdCommand, {
      stdio: 'inherit'
    });
  } catch (error) {
    console.error(chalk.hex('#e4da65')('代码重复检测执行失败'));
    process.exit(1); // 使用1作为退出码，通常代表错误发生
  }
};

export { DEFAULT_JSCPD_CONFIG, jecpdCommand };
