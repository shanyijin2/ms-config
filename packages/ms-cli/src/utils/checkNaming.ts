import chalk from 'chalk';
import fs from 'fs-extra';
import pLimit from 'p-limit';
import path from 'path';
import { done, error, info } from './logger';

const limit = pLimit(10); // 限制并发数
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

const UPPER_PRTTREN = /^[A-Z][a-zA-Z0-9]*$/;
const CAMEL_PRATTERN =
  /^[a-z0-9]+([a-z0-9]*[A-Z][a-z0-9]*)*(?:\.[a-z]+([a-z0-9]*[A-Z][a-z0-9]*)*)*$/;

async function validateFile(file: string, inComponents: boolean) {
  // 获取文件类型
  const fileExtName = path.extname(file);
  // 获取文件名
  const baseName = path.basename(file, fileExtName);
  // 排除 Index or hook file
  if (/^(index|use[A-Z][a-zA-Z]*)$/.test(baseName)) {
    return true;
  }
  // 先判断js, ts, less文件
  if (['.less', '.ts', '.js'].includes(fileExtName)) {
    if (!CAMEL_PRATTERN.test(baseName)) {
      error(
        `File name -- components 下的文件 ${chalk.yellow(baseName)}${chalk.yellow(
          fileExtName
        )} !LowerCamelCase: ${file}`
      );
      return false;
    }
  }

  // jsx | tsx 文件校验
  if (['.jsx', '.tsx'].includes(fileExtName)) {
    if (inComponents) {
      // 组件大写
      if (!UPPER_PRTTREN.test(baseName)) {
        error(
          `File name -- ${chalk.yellow(baseName)}${chalk.yellow(
            fileExtName
          )} !UpperCamelCase: ${file}`
        );
        return false;
      }
    } else {
      // 非组件小写
      if (!CAMEL_PRATTERN.test(baseName)) {
        error(
          `File name -- ${chalk.yellow(baseName)}${chalk.yellow(
            fileExtName
          )} !LowerCamelCase: ${file}`
        );
        return false;
      }
    }
  }

  // 默认大驼峰
  return true;
}

/**
 * 校验文件类型
 * @param dirPath
 * @param inComponents
 */
async function validateComponentFolderAsync(dirPath: string, inComponents = false) {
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
              error(
                `Folder name ${chalk.yellow(
                  itemName
                )} is UpperCamelCaseFolder should be located within "components" | UpperCamelCaseFolder: ${fullPath}`
              );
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
    console.error(`Error reading directory: ${dirPath}`, err);
  }
}
// 从脚本位置查找src目录
function findSrcDirectory() {
  let currentPath = process.cwd(); // 获取当前工作目录
  while (currentPath !== path.parse(currentPath).root) {
    const potentialSrc = path.join(currentPath, 'src');
    if (fs.existsSync(potentialSrc) && fs.statSync(potentialSrc).isDirectory()) {
      return potentialSrc;
    }
    currentPath = path.dirname(currentPath);
  }
  return '';
}

// 从components目录开始检查
const checkNamingFn = async () => {
  const srcPath: string = findSrcDirectory();
  if (fs.existsSync(srcPath) && fs.statSync(srcPath).isDirectory()) {
    info('开始文件命名检查');
    // 读取文件夹内容
    const srcItemNames = await fs.readdir(srcPath);
    const checkList = srcItemNames.filter((item) => CHACK_FILE_LIST.includes(item));

    for await (const floder of checkList) {
      const floderFullPath = path.join(srcPath, floder);
      await validateComponentFolderAsync(floderFullPath);
    }

    done('文件命名检查已完成');
  } else {
    console.error('The "src" directory was not found.');
    process.exit(1);
  }
};
export { checkNamingFn };
