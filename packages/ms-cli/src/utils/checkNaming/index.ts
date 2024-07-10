import chalk from 'chalk';
import fs from 'fs-extra';
import path from 'path';
import { done, error, info } from '../logger';
import { CAMEL_CASE, CHECK_FILE_LIST, UPPER_CASE, limit } from './config';

// 当前命名执行后是否通过
let ADOPT: boolean = true;

// 封装的写入函数，使用队列管理写入操作
const queue: string[] = [];
const enqueueAppendContentToMsCheckFile = (content: string) => {
  // TODO: 需要保存写入文案和提示两种文案
  queue.push(content);
};

/**
 * 文件log
 * @param {string} fullPath 文件路径
 */
const logFile = (fullPath: string, CASE: 'UpperCamelCase' | 'LowerCamelCase' | '__tests__') => {
  // 获取文件名（含后缀）
  const baseName = path.basename(fullPath);

  let baseSuffix = `should be ${CASE}: ${fullPath}`;
  if (CASE === '__tests__') baseSuffix = `should be located within the ${CASE}: ${fullPath}`;

  error(`file -- ${chalk.yellow(baseName)} ${baseSuffix}`);
  enqueueAppendContentToMsCheckFile(`file -- ${baseName} ${baseSuffix}`);
};

/**
 * 向msCheck/fileName.txt文件追加内容，每次追加前自动插入空行。
 * @param {string} content 要写入文件的字符串内容。
 */
const appendContentToMsCheckFile = () => {
  return new Promise(async (resolve, reject) => {
    // 获取当前工作目录
    const cwd = process.cwd();
    // 构建目标文件的完整路径
    const dirPath = path.join(cwd, 'msCheck');
    const filePath = path.join(dirPath, 'fileName.txt');

    // 创建目录，如果目录不存在
    fs.mkdir(dirPath, { recursive: true }, async (mkdirErr) => {
      if (mkdirErr) {
        error(`Error creating directory: ${mkdirErr}`);
        return reject(`Error creating directory: ${mkdirErr}`);
      }
      if (queue.length) {
        ADOPT = false;
        const content = queue.reduce((str, itemStr) => {
          return str ? `${str}\n${itemStr}` : itemStr;
        }, '');
        // 读取当前文件内容（如果文件存在）
        fs.readFile(filePath, 'utf8', async (readErr) => {
          if (readErr && readErr.code !== 'ENOENT') {
            // 如果读取时发生错误（除文件不存在外）
            error(`Error reading the file:${readErr}`);
          } else {
            // 写入数据到文件，如果文件不存在则创建
            fs.writeFile(filePath, content, 'utf8', (writeErr) => {
              if (writeErr) {
                error(`Error writing to the file: ${writeErr}`);
                return reject(`Error writing to the file: ${writeErr}`);
              }
              resolve('0');
              done(`查看 "${filePath}" 获取详细检查结果.`);
            });
          }
        });
      } else {
        try {
          await fs.rm(filePath, { force: true }); // force: true 会忽略不存在的文件，避免错误
          done(`File "${filePath}" has been deleted successfully.`);
        } catch (rmErr) {
          console.error(`Error deleting the file: ${rmErr}`);
        }
        resolve('0');
      }
    });
  });
};

/**
 * 文件校验
 * @param file
 * @param inComponents
 * @returns
 */
const validateFile = async (fullPath: string, inComponents: boolean) => {
  // 获取文件后缀
  const fileExtName = path.extname(fullPath);
  // 获取文件名，并移除后缀
  const baseName = path.basename(fullPath, fileExtName);
  // 排除 index or hook file
  if (/^(index|data|config|util|use[A-Z][a-zA-Z]*)$/.test(baseName)) {
    return true;
  }

  // 非测试文件夹下的测试文件
  if (baseName.includes('.test')) {
    logFile(fullPath, '__tests__');
    return false;
  }
  // 先判断js, ts, less文件
  if (['.less', '.ts', '.js'].includes(fileExtName)) {
    if (!CAMEL_CASE.test(baseName)) {
      logFile(fullPath, 'LowerCamelCase');
      return false;
    }
  }
  // jsx | tsx 文件校验
  if (['.jsx', '.tsx'].includes(fileExtName)) {
    if (inComponents) {
      // 组件大写
      if (!UPPER_CASE.test(baseName)) {
        logFile(fullPath, 'UpperCamelCase');
        return false;
      }
    } else {
      // 非组件小写
      if (!CAMEL_CASE.test(baseName)) {
        logFile(fullPath, 'LowerCamelCase');
        return false;
      }
    }
  }

  // 默认大驼峰
  return true;
};

/**
 * 测试文件命名校验
 * @param dirPath
 */
const validateTestFolderAsync = async (dirPath: string) => {
  try {
    // 读取文件夹内容，可能是目录也可能是测试文件
    const testItems = await fs.readdir(dirPath, { withFileTypes: true });
    // 遍历文件夹中的每一项
    for await (const item of testItems) {
      const fullPath = path.join(dirPath, item.name);
      // 如果是文件，则检查其名称是否遵循小驼峰命名规则
      if (item.isFile()) {
        if (!CAMEL_CASE.test(item.name)) {
          logFile(fullPath, 'LowerCamelCase');
        }
      }
      // 如果是目录，则递归进入并继续校验
      if (item.isDirectory()) {
        return;
      }
    }
  } catch (err) {
    console.error('读取目录失败', err);
  }
};

/**
 * 校验文件类型
 * @param dirPath
 * @param inComponents
 */
const validateComponentFolderAsync = async (dirPath: string, inComponents = false) => {
  try {
    // 读取文件夹名称
    const dirName = path.basename(dirPath);
    // 读取文件夹内容
    const items = await fs.readdir(dirPath);
    for await (const itemName of items) {
      // 文件路径
      const fullPath = path.join(dirPath, itemName);
      // 文件信息
      const stats = await fs.stat(fullPath);
      // 上级是大写组件或者components文件夹
      const itemDirInComponents = UPPER_CASE.test(dirName) || dirName === 'components';
      // 文件目录校验过程
      if (stats.isDirectory()) {
        // 1. 约定__tests__为测试目录，执行测试校验
        if (itemName === '__tests__') {
          // 测试文件目录内，不校验其他目录內型，且没有递归过程
          await validateTestFolderAsync(fullPath);
          continue;
        }

        // 2. 大驼峰目录递归过程
        if (UPPER_CASE.test(itemName)) {
          await validateComponentFolderAsync(fullPath, true);
          // 但是不处于组件文件内
          if (!itemDirInComponents) {
            error(
              `folder ${chalk.yellow(
                itemName
              )} should be located within the "components" | UpperCamelCaseFolder: ${fullPath}`
            );
            await enqueueAppendContentToMsCheckFile(
              `folder ${itemName} should be located within the "components" | UpperCamelCaseFolder: ${fullPath}`
            );
          }
          continue;
        }

        // 3. 小驼峰目录递归过程
        // 仅上一层components进行提示组件目录 进行提示
        // 后续组件中允许config，data这种组件中的目录
        if (dirName === 'components') {
          error(
            `folder ${chalk.yellow(
              itemName
            )} should not be located within the "components": ${fullPath}`
          );
          await enqueueAppendContentToMsCheckFile(
            `folder ${itemName} should not be located within the "components": ${fullPath}`
          );
        }
        // 如果当前文件夹是components，但上级是组件目录
        if (itemName === 'components' || itemDirInComponents) {
          // 如果是components目录，或已经是components的子目录，则标记为inComponents=true
          await validateComponentFolderAsync(fullPath, true);
        } else {
          // 对其他目录递归，但不标记为components内
          await validateComponentFolderAsync(fullPath, inComponents);
        }
      } else {
        // 文件校验过程
        await limit(async () => {
          await validateFile(fullPath, itemDirInComponents || inComponents);
        });
      }
    }
  } catch (err) {
    error(`Error reading directory: ${dirPath}`);
  }
};
// 从脚本位置查找src目录
const findSrcDirectory = async () => {
  // 获取当前工作目录
  let currentPath = process.cwd();
  while (currentPath !== path.parse(currentPath).root) {
    const potentialSrc = path.join(currentPath, 'src');
    if (fs.existsSync(potentialSrc) && fs.statSync(potentialSrc).isDirectory()) {
      return potentialSrc;
    }
    currentPath = path.dirname(currentPath);
  }
  return '';
};

/**
 * 文件命名校验
 */
const checkNamingFn = async () => {
  const srcPath: string = await findSrcDirectory();
  if (!fs.existsSync(srcPath) || !fs.statSync(srcPath).isDirectory()) {
    error('The "src" directory was not found.');
    process.exit(1);
  }
  info('开始文件命名检查 -- (index|data|config|util|use[A-Z][a-zA-Z]).(ts|tsx) 为免校验文件.');
  console.log();
  // 读取文件夹内容
  const srcItemNames = await fs.readdir(srcPath);
  const checkList = srcItemNames.filter((item) => CHECK_FILE_LIST.includes(item));
  for await (const folder of checkList) {
    const folderFullPath = path.join(srcPath, folder);
    await validateComponentFolderAsync(folderFullPath);
  }

  try {
    await appendContentToMsCheckFile();
  } catch (fileErr) {
    error('文件写入异常');
  }
  console.log();
  if (!ADOPT) {
    error('文件命名检查未通过.');
    process.exit(1);
  }
  done('文件命名检查已完成');
};
export { checkNamingFn };
