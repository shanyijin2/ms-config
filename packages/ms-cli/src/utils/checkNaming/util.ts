import fs from 'fs-extra';
import path from 'path';
import { error, warn } from '../logger';
import { EXCLUDE_COUNT_VALID_FILE, TOTAL_LINES_ERROR, TOTAL_LINES_WORN } from './config';

export const checkFileLines = (filePath: string) => {
  return new Promise<boolean>((resolve, reject) => {
    // 读取文件
    fs.readFile(filePath, 'utf-8', (err, data) => {
      if (err) {
        error(`Error reading file: ${err.message}`);
        return reject(false);
      }
      // 部分文件跳过检测
      const filterFile = EXCLUDE_COUNT_VALID_FILE.filter((str) => filePath.includes(str));
      if (filterFile.length) {
        return resolve(true);
      }
      // 将数据分割成行
      const lines = data.split(/\r?\n/);
      // 总计代码行数
      const fillLines = lines.length;

      // 文件行数超过告警阈值
      if (fillLines > TOTAL_LINES_WORN) {
        // 文件行数超过错误阈值
        if (fillLines > TOTAL_LINES_ERROR) {
          // 通过注释 @check-naming-nocheck 可以将错误降级成告警
          if (lines[0] && lines[0].includes('//')) {
            const headLines = `${lines?.[0]}${lines?.[1]}${lines?.[2]}`;
            if (headLines.includes('@check-naming-nocheck')) {
              warn(
                `total number of lines ${fillLines} : ${filePath}, But it skipped-- '//@check-naming-nocheck'`
              );
              return resolve(true);
            }
          }
          error(
            `total number of lines ${fillLines} > ${TOTAL_LINES_ERROR}: ${filePath} , You can use the comment '//@check-naming-nocheck' at the top of the file to skip it`
          );
          resolve(false);
        } else {
          // 输出结果
          warn(`total number of lines ${fillLines} > ${TOTAL_LINES_WORN}: ${filePath}`);
          resolve(true);
        }
      } else {
        resolve(true);
      }
    });
  });
};

/**
 * 获取 src 目录
 * @returns {string} potentialSrc
 */
export const findSrcDirectory = async () => {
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
