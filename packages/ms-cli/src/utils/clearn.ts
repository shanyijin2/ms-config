import fs from 'fs';
import path from 'path';
import { wrapLoading } from './common';

/**
 * 清除项目依赖
 */
const deleteFn = () => {
  const filesToClean = ['node_modules', 'yarn.lock', 'pnpm-lock.yaml'];
  filesToClean.forEach((filePath) => {
    const resolvedPath = path.resolve(filePath);
    try {
      const stats = fs.lstatSync(resolvedPath);
      if (stats.isFile() || stats.isSymbolicLink()) {
        fs.unlinkSync(resolvedPath);
        console.log(`Deleted file: ${resolvedPath}`);
      } else if (stats.isDirectory()) {
        fs.rmSync(resolvedPath, { recursive: true });
        console.log(`Deleted directory: ${resolvedPath}`);
      } else {
        console.warn(`Skipped unknown file type: ${resolvedPath}`);
      }
    } catch (error: any) {
      if (error.code !== 'ENOENT') {
        console.error(`Error deleting file: ${resolvedPath}`, error);
      }
    }
  });
};

const deleteFiles = () => wrapLoading(deleteFn, 'Waiting for file delete...');

export { deleteFiles };
