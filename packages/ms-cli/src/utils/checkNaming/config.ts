import pLimit from 'p-limit';

export const limit = pLimit(10); // 限制并发数

// 需要校验的文件夹
export const CHECK_FILE_LIST = [
  'components',
  'constants',
  'models',
  'pages',
  'routes',
  'service',
  'styles',
  'utils'
];

// 文件校验正则
export const UPPER_CASE = /^[A-Z][a-zA-Z0-9]*$/;
export const CAMEL_CASE =
  /^[a-z0-9]+([a-z0-9]*[A-Z][a-z0-9]*)*(?:\.[a-z]+([a-z0-9]*[A-Z][a-z0-9]*)*)*$/;
