import chalk from 'chalk';
import fs from 'fs-extra';
import pLimit from 'p-limit';
import path from 'path';
import { done, error, info } from './logger';

const limit = pLimit(10); // 限制并发数
const camelCasePattern =
  /^[a-z]+([a-z0-9]*[A-Z][a-z0-9]*)*(?:\.[a-z]+([a-z0-9]*[A-Z][a-z0-9]*)*)*$/;

async function validateFile(file: string) {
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
    if (!camelCasePattern.test(baseName)) {
      error(
        `File name -- components 下的文件 ${chalk.yellow(baseName)}${chalk.yellow(
          fileExtName
        )} !LowerCamelCase: ${file}`
      );
      return false;
    }
  }

  // jsx | tsx 文件必须大写
  if (['.jsx', 'tsx'].includes(fileExtName)) {
    if (!/^[A-Z][a-zA-Z]*\.(tsx|jsx)$/.test(file)) {
      error(
        `File name -- components 下的文件 ${chalk.yellow(baseName)}${chalk.yellow(
          fileExtName
        )} !UpperCamelCase: ${file}`
      );
      return false;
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
    // 读取文件夹内容
    const items = await fs.readdir(dirPath);
    await Promise.all(
      items.map(async (itemName) => {
        const fullPath = path.join(dirPath, itemName);
        const stats = await fs.stat(fullPath);
        if (stats.isDirectory()) {
          if (itemName === 'components') {
            // 如果是components目录，或已经是components的子目录，则标记为inComponents=true
            await validateComponentFolderAsync(fullPath, true);
          } else if (inComponents) {
            // 如果已经在components内，则继续检查，但不再额外标记
            await validateComponentFolderAsync(fullPath, true);
            // components下第一级文件夹大驼峰校验
            if (dirPath.endsWith('components') && !/^[A-Z][a-zA-Z]*$/.test(itemName)) {
              error(
                `Folder name -- components 下第一级目录 ${chalk.yellow(
                  itemName
                )} !UpperCamelCase: ${fullPath}`
              );
            }
          } else {
            // 对其他目录递归，但不标记为components内
            await validateComponentFolderAsync(fullPath, inComponents);
            // 对pages下第一级目录进行判断，必须是小写
            if (dirPath.endsWith('pages') && !/^[a-z][a-zA-Z]*$/.test(itemName)) {
              error(
                `Folder name -- pages 下第一级目录 ${chalk.yellow(
                  itemName
                )} !LowerCamelCase: ${fullPath}`
              );
            }
          }
        } else if (inComponents) {
          // 只有当 inComponents 为 true 时，才进行文件命名规则的检查
          await limit(async () => {
            await validateFile(fullPath);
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

    await validateComponentFolderAsync(srcPath);

    done('文件命名检查已完成');
  } else {
    console.error('The "src" directory was not found.');
    process.exit(1);
  }
};
export { checkNamingFn };
