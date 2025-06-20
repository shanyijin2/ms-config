---
title: FAQ
order: 4
group:
  title: 其他
  order: 10
---

# FAQ

## @msxf/umiconfig: 1.x 版本到 2.x 有什么区别吗？

1. React17 升级到 React18
2. React Router5 升级到 React Router6
3. webpack4 升级到 webpack5
4. cloud-cli 强约束功能集成
5. webpack 配置插件化
6. antd5 默认支持
7. 代码拆分策略优化

## @msxf/ms-cli 是什么？

一个前端工具集，支持项目脚本调用，也支持命令行调用

## 如何将项目用的 @msxf/umiconfig: 1.x 版本，如何快速升级到 2.x？

<a href="https://weikezhijia.feishu.cn/wiki/MRmXwDU7vi4fDokic05cf4yrnvb" target="_blank">参考文档</a>

## 微前端项目需要独立访问，应该怎么做？

1. publicPath 路径配置改成 /
2. 修改 resourceFreight 策略

```ts
// config/config
defineConfig({
  // 不配置 resourceFreight 或使用 splitChunk 模式
  resourceFreight: 'splitChunk'
});
```

## 项目安装依赖时，报 node 版本问题，怎么解决？

1. node 版本过低，在项目中添加 .yarnrc 配置文件，设置如下内容

```
registry "http://npm.msxf.com/"

ignore-engines true

```

## 项目本地开发没有问题，流水线构建异常

1. 如果提示 '~@/styles/vars.less' wasn't found

- 可能是项目中 yarn.lock 锁了某个 @msxf/umiconfig 版本导致，通常可以通过执行 yarn rm（实际执行 ms-cli clean）清空依赖、缓存、.lock 文件，再重新安装即可
- 问题解决后，将 yarn.lock 上传至 git 仓库

## 此前用的 @msxf/umiconfig: 1.x 版本，期望直接接入 @msxf/ms-cli 的校验工具应该怎么做？

可以，独立安装 @msxf/ms-cli `1.0.19+` 版本

## 本地如何把微前端**子项目**嵌套在**主项目**里进行开发调试

1. 子项目修改 publicPath

```ts
// config/config
const PRODUCTION = process.env.NODE_ENV === 'production';

defineConfig({
  // publicPath改成动态
  publicPath: PRODUCTION ? '/msportal/xxx/' : '/',
  // 关闭 mfsu，qiankun环境中 mfsu 存在缓存问题，调试的时候可以关掉
  mfsu: false
});
```

2. 主项目引入本地域名

- 如果 qiankun 是运行时配置

```ts
// app.tsx
// 动态注册子应用
export const qiankun = async () => {
  await appSecretToEnv();
  const appRes = await getApplication();
  const appList = appRes?.data?.list || [];
  systems = appList;
  return qiankunUtil(appList);
};

// 修改对应的子应用入口即可
const qiankunUtil = () => {
  if (process.env.NODE_ENV === 'production') {
    // ...
  } else {
    //  本地单独调试子应用
    if (ename === 'helper') {
      currentObj.apps.push({
        name: ename,
        props: {
          usingSentryHub: usingSentryHub
        },
        entry: 'http://dev1.msxfyun.test:8011/helper'
      });
    } else {
      // ...
    }
  }
};
```

- 如果 qiankun 是 config 配置

```ts
// config/config
 qiankun: {
    slave: {},
    master: {
      apps: [
        {
          name: 'fastx',
          entry:
            'production' === process.env.NODE_ENV
              ? '/backend/cmt/'
              // 改成本地联调地址即可
              : 'http://mscloud-admin-dev2.msxfcloud.test/backend/cmt/'
        }
      ]
    }
  }

```

## 本地安装项目 **Typescript** 报错

常见的错误可能有

1. TS2786: 'xx' cannot be used as a JSX component.

2. 使用 @ant-design/icons 提示参数 rev 必填

- 此类问题多是出现在 @msxf/umiconfig 直接由 1.x 升级到 2.x 的项目中
- 根本原因是项目中 yarn.lock 文件锁了@types/react 和 typescript 这两个文件
- 解决报错

```bash
# 快速删除项目中的 node_modules 、yarn.lock、.umi、.umi-production、.umi-test文件
yarn rm
# 重新安装
yarn
```
