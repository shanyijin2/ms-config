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

/**
 * 向msCheck/fileName.txt文件追加内容，每次追加前自动插入空行。
 * @param {string} content 要写入文件的字符串内容。
 */
const appendContentToMsCheckFile = (content: string) => {
  // 获取当前工作目录
  const cwd = process.cwd();
  // 构建目标文件的完整路径
  const filePath = path.join(cwd, 'msCheck', 'fileName.txt');
  error(content);
  ADOPT = false;
  // 读取当前文件内容（如果文件存在）
  fs.readFile(filePath, 'utf8', (readErr, fileData) => {
    if (readErr && readErr.code !== 'ENOENT') {
      // 如果读取时发生错误（除文件不存在外）
      error(`Error reading the file:${readErr}`);
    } else {
      // 准备写入的数据，前面加上换行符
      const newData = `\n${content}`;
      // 写入数据到文件，如果文件不存在则创建
      fs.writeFile(filePath, fileData ? `${fileData}${newData}` : newData, 'utf8', (writeErr) => {
        if (writeErr) {
          error(`Error writing to the file: ${writeErr}`);
        }
      });
    }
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
  if (/^(index|use[A-Z][a-zA-Z]*)$/.test(baseName)) {
    return true;
  }
  // 先判断js, ts, less文件
  if (['.less', '.ts', '.js'].includes(fileExtName)) {
    if (!CAMEL_PRATTERN.test(baseName)) {
      const content = `File name -- components 下的文件 ${chalk.yellow(baseName)}${chalk.yellow(
        fileExtName
      )} !LowerCamelCase: ${file}`;
      appendContentToMsCheckFile(content);
      return false;
    }
  }
  // jsx | tsx 文件校验
  if (['.jsx', '.tsx'].includes(fileExtName)) {
    if (inComponents) {
      // 组件大写
      if (!UPPER_PRTTREN.test(baseName)) {
        const content = `File name -- ${chalk.yellow(baseName)}${chalk.yellow(
          fileExtName
        )} !UpperCamelCase: ${file}`;
        appendContentToMsCheckFile(content);
        return false;
      }
    } else {
      // 非组件小写
      if (!CAMEL_PRATTERN.test(baseName)) {
        const content = `File name -- ${chalk.yellow(baseName)}${chalk.yellow(
          fileExtName
        )} !LowerCamelCase: ${file}`;
        appendContentToMsCheckFile(content);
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
        if (stats.isDirectory()) {
          // 如果当前文件夹是大驼峰
          if (UPPER_PRTTREN.test(itemName)) {
            // 上级是大写组件或者components文件夹
            const itemDirInComponents = UPPER_PRTTREN.test(dirName) || dirName === 'components';
            await validateComponentFolderAsync(fullPath, true);
            if (!itemDirInComponents) {
              const content = `Folder name ${chalk.yellow(
                itemName
              )} is UpperCamelCaseFolder should be located within "components" | UpperCamelCaseFolder: ${fullPath}`;
              appendContentToMsCheckFile(content);
            }
          } else {
            if (itemName === 'components') {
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
            await validateFile(fullPath, inComponents);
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
  // 构建目标文件的完整路径
  const filePath = path.join(currentPath, 'msCheck', 'fileName.txt');
  // 检查文件是否存在，如果存在则清空，如果不存在则创建并清空
  await fs.writeFile(filePath, '', (err) => {
    if (err) {
      console.error('Error creating/clearing the file:', err);
    } else {
      info(`查看 "${filePath}" 获取详细检查结果.`);
    }
  });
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

  console.log();
  info('开始文件命名检查');
  console.log();
  // 读取文件夹内容
  const srcItemNames = await fs.readdir(srcPath);
  const checkList = srcItemNames.filter((item) => CHACK_FILE_LIST.includes(item));
  for await (const floder of checkList) {
    const floderFullPath = path.join(srcPath, floder);
    await validateComponentFolderAsync(floderFullPath);
  }

  console.log();
  if (!ADOPT) {
    error('文件命名检查未通过.');
    process.exit(1);
  }
  done('文件命名检查已完成');
};
export { checkNamingFn };
