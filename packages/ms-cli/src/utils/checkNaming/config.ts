import pLimit from 'p-limit';

export const limit = pLimit(10); // 限制并发数

/** 需要校验的文件夹 */
export const CHECK_FILE_LIST = [
  'components',
  'constants',
  'models',
  'pages',
  'routes',
  'service',
  'services',
  'hooks',
  'styles',
  'utils'
];

/** 文件校验正则 */
export const UPPER_CASE = /^[A-Z][a-zA-Z0-9]*$/;
export const CAMEL_CASE =
  /^[a-z0-9]+([a-z0-9]*[A-Z][a-z0-9]*)*(?:\.[a-z]+([a-z0-9]*[A-Z][a-z0-9]*)*)*$/;

/** 代码行数告警阈值350 */
export const TOTAL_LINES_WORN = 350;
/** 代码行数错误阈值500 */
export const TOTAL_LINES_ERROR = 500;

/** 代码行数有效统计文件 */
export const COUNT_VALID_FILE = ['.tsx', '.ts', '.jsx', '.js', '.less', '.sass', '.css'];

/** 代码行数不检测文件类型 */
export const EXCLUDE_COUNT_VALID_FILE = ['.d.ts'];
