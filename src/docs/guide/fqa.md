---
title: FAQ
order: 4
---

# FAQ

## @msxf/umiconfig: 1.x 版本到 2.x 有什么区别吗？

1. React17 升级到 React18
2. React Router5 升级到 React Router6
3. webpack4 升级到 webpack5
4. ms-cli 强约束功能集成
5. webpack 配置插件化
6. antd5 默认支持
7. 代码拆分策略优化

## @msxf/ms-cli 是什么？

一个前端工具集，支持命令行调用，也支持项目脚本调用

## 项目中之前就用的 @msxf/umiconfig: 1.x 版本，如何快速升级到 2.x？

<a href="https://weikezhijia.feishu.cn/wiki/MRmXwDU7vi4fDokic05cf4yrnvb" target="_blank">参考文档</a>

## 微前端项目需要独立访问，应该怎么做？

1. publicPath 路径配置改成 /
2. 非 qiankun 子应用项目， resourceFreight 使用非 cdn 模式即可
3. node 版本过低，项目设置 ignore-engines true 可以暂时解决
