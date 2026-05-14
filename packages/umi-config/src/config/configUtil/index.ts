import type { umiConfigType } from '../type';

type RouterItems = umiConfigType['routes'];

export const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// 移除对象属性,比如icon
export const removeProps = (arr: RouterItems, props: string[] = ['icon']): RouterItems => {
  if (arr && arr.length) {
    return arr.map(({ routes = [], ...rest }) => {
      const newObj = Object.assign({}, rest);
      props.forEach((prop) => {
        if (newObj.hasOwnProperty(prop)) {
          delete newObj[prop as keyof typeof newObj];
        }
      });
      if (routes?.length) return { ...newObj, routes: removeProps(routes, props) };
      return newObj;
    });
  }
  return arr;
};
