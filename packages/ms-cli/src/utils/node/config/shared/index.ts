export * from './env';
export * from './download';
// export * from './cache';

const compatibleArray = (a: any) => (Array.isArray(a) ? Array.from(a) : []);
const splitStr = (
  str = '',
  splitKey = '',
  options = {
    trim: true
  }
) => {
  const arr = str.split(splitKey).map((item) => {
    if (options.trim) {
      return item.trim();
    } else {
      return item;
    }
  });
  return arr;
};

const queueRun = (
  arr: any[],
  opf: (p: any) => Promise<any>,
  tf: (...p: any) => any,
  cf: (...p: any) => any
): Promise<any> => {
  if (arr.length) {
    return opf(arr[0])
      .then((res) => {
        tf(res);
      })
      .catch((error) => {
        cf(error);
      })
      .finally(() => {
        const t = arr.slice(1);
        if (t.length) {
          return queueRun(t, opf, tf, cf);
        }
      });
  } else {
    return Promise.resolve();
  }
};

export { compatibleArray, splitStr, queueRun };
