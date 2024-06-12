import chalk from 'chalk';
import fs from 'fs-extra';
import pLimit from 'p-limit';
import path from 'path';
import { done, error, info } from './logger';

const limit = pLimit(10); // 限制并发数

// 需要校验的文件夹
const CHACK_FILE_LIST = [
  'components',
  'constants',
  'models',
  'pages',
  'routes',
  'service',
  'styles',
  'utils'
];

// 当前命名执行后是否通过
let ADOPT: boolean = true;
// 文件校验正则
const UPPER_PRTTREN = /^[A-Z][a-zA-Z0-9]*$/;
const CAMEL_PRATTERN =
  /^[a-z0-9]+([a-z0-9]*[A-Z][a-z0-9]*)*(?:\.[a-z]+([a-z0-9]*[A-Z][a-z0-9]*)*)*$/;

// 封装的写入函数，使用队列管理写入操作
const queue: string[] = [];
const enqueueAppendContentToMsCheckFile = (content: string) => {
  // TODO: 需要保存写入文案和提示两种文案
  queue.push(content);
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
          error(itemStr);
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
          console.log(`File "${filePath}" has been deleted successfully.`);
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
const validateFile = async (file: string, inComponents: boolean) => {
  // 获取文件类型
  const fileExtName = path.extname(file);
  // 获取文件名
  const baseName = path.basename(file, fileExtName);
  // 排除 index or hook file
  if (/^(index|data|config|use[A-Z][a-zA-Z]*)$/.test(baseName)) {
    return true;
  }
  // 先判断js, ts, less文件
  if (['.less', '.ts', '.js'].includes(fileExtName)) {
    if (!CAMEL_PRATTERN.test(baseName)) {
      const content = `file -- ${chalk.yellow(baseName)}${chalk.yellow(
        fileExtName
      )} should be LowerCamelCase: ${file}`;
      await enqueueAppendContentToMsCheckFile(content);
      return false;
    }
  }
  // jsx | tsx 文件校验
  if (['.jsx', '.tsx'].includes(fileExtName)) {
    if (inComponents) {
      // 组件大写
      if (!UPPER_PRTTREN.test(baseName)) {
        const content = `file -- ${chalk.yellow(baseName)}${chalk.yellow(
          fileExtName
        )} should be UpperCamelCase: ${file}`;
        await enqueueAppendContentToMsCheckFile(content);
        return false;
      }
    } else {
      // 非组件小写
      if (!CAMEL_PRATTERN.test(baseName)) {
        const content = `file -- ${chalk.yellow(baseName)}${chalk.yellow(
          fileExtName
        )} should be LowerCamelCase: ${file}`;
        await enqueueAppendContentToMsCheckFile(content);
        return false;
      }
    }
  }

  // 默认大驼峰
  return true;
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
    await Promise.all(
      items.map(async (itemName) => {
        const fullPath = path.join(dirPath, itemName);
        const stats = await fs.stat(fullPath);
        // 上级是大写组件或者components文件夹
        const itemDirInComponents = UPPER_PRTTREN.test(dirName) || dirName === 'components';

        if (stats.isDirectory()) {
          // 如果当前文件夹是大驼峰
          if (UPPER_PRTTREN.test(itemName)) {
            await validateComponentFolderAsync(fullPath, true);
            if (!itemDirInComponents) {
              const content = `folder ${chalk.yellow(
                itemName
              )} should be located within "components" | UpperCamelCaseFolder: ${fullPath}`;
              await enqueueAppendContentToMsCheckFile(content);
            }
          } else {
            // 如果当前文件夹是小驼峰则上级components
            if (dirName === 'components') {
              const content = `folder ${chalk.yellow(
                itemName
              )} should not be located within "components": ${fullPath}`;
              await enqueueAppendContentToMsCheckFile(content);
            }
            if (itemName === 'components' || itemDirInComponents) {
              // 如果是components目录，或已经是components的子目录，则标记为inComponents=true
              await validateComponentFolderAsync(fullPath, true);
            } else {
              // 对其他目录递归，但不标记为components内
              await validateComponentFolderAsync(fullPath, inComponents);
            }
          }
        } else {
          // 组件级校验
          await limit(async () => {
            // 第一级
            await validateFile(fullPath, itemDirInComponents || inComponents);
          });
        }
      })
    );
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
  info('开始文件命名检查 -- (index|data|config|use[A-Z][a-zA-Z]).(ts|tsx) 为免校验文件.');
  console.log();
  // 读取文件夹内容
  const srcItemNames = await fs.readdir(srcPath);
  const checkList = srcItemNames.filter((item) => CHACK_FILE_LIST.includes(item));
  for await (const floder of checkList) {
    const floderFullPath = path.join(srcPath, floder);
    await validateComponentFolderAsync(floderFullPath);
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
