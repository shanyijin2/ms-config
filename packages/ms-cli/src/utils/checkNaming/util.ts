import fs from 'fs-extra';
import path from 'path';
import { error, warn } from '../logger';
import { TOTAL_LINES_ERROR, TOTAL_LINES_WORN } from './config';

export const checkFileLines = (filePath: string) => {
  return new Promise<boolean>((resolve, reject) => {
    // 读取文件
    fs.readFile(filePath, 'utf-8', (err, data) => {
      if (err) {
        console.error(`Error reading file: ${err.message}`);
        return reject(false);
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
                `${filePath}: Total number of lines ${fillLines}, But it skipped--(@check-naming-nocheck) `
              );
              return resolve(true);
            }
          }
          error(`${filePath}: Total number of lines ${fillLines}`);
          resolve(false);
        } else {
          // 输出结果
          warn(`${filePath}: Total number of lines ${fillLines}`);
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
