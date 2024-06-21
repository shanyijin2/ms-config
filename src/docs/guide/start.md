---
title: 快速开始
order: 1
---

# MS-Configs

Antd-MS 是基于 Ant Design 而开发的模板组件，根据马上云的实际业务场景提供更高级别的抽象，开箱即用。可以显著的提升开发马上云项目的效率，更加专注于业务。

- <a>MsLayout</a> 解决布局的问题，提供开箱即用的菜单和面包屑功能
- <a>MsTable</a> 表格模板组件，抽象网络请求和表格格式化
- 表单模板组件，预设常见布局和行为

在使用之前可以查看一下典型的 Demo 来判断组件是否适合你的业务。Antd-MS 是根据马上云业务场景提炼的, 预设了相当多的样式和行为。这些行为和样式更改起来会比较困难，如果你的业务需要丰富的自定义建议直接使用 Ant Design。

## 公司 npm 镜像仓库

`@msxf/antd-ms` 没有发布到公有的 npm 上，需要先设置公司的私有镜像

```shell
npm config set registry http://npm.msxf.com
# or
yarn config set registry http://npm.msxf.com
```

## 前置依赖

请先检查项目中是否已安装以下依赖，已经安装 `@msxf/umiconfig` 则忽略

```
"react": ">=16.9.0",
"react-dom": ">=16.9.0",
"antd": ">=4.24.0"
```

## 安装

`@msxf/antd-ms@2.x` 是基于 `antd@4.x` 开发的，目前还不支持 `antd@5.x`

```shell
npm install @msxf/antd-ms
# or
yarn add @msxf/antd-ms
```

## 配置

如果 `@msxf/umiconfig >= 1.1.5` 要注意以下两点

1. 需要单独引入 antd 样式

```css
/** global.less */
```

2. 要确保 antd 样式在 antd-ms 组件之前引入

```


```
