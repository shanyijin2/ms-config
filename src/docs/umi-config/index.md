---
order: 1
toc: content
---

# API

经过长期的业务积累，我们默认集成了一个高效的最佳实践方案体系，旨在满足广泛的应用开发需求。同时，我们重视灵活性，提供了定制化配置选项，帮助特定应用实现独特需求的精准处理，确保无论是通用还是个性化的项目都能达到最佳状态。

## modifyVars

通过 `lessLoader` 来注册应用的 `less`变量。支持两种方式使用

1. 项目基础变量，如 antd4 样式 prefixCls、少量重要的项目级容器样式

```ts
// config/config.ts
const config = defineConfig({
  modifyVars: {
    '@ant-prefix': PROJECT_CONFIG.NAME + '-ant', // ant前缀 样式隔离
    /* 自定义less变量 */
    '@define-prefix': PROJECT_CONFIG.NAME,
    '@prefix': PROJECT_CONFIG.NAME
  }
});
```

2. 约定：/src/styles/vars.less 文件为全局样式变量声明文件，在该文件定义的样式可以在任何一个.less 中消费使用

> umiconfig 内部通过 lessLoader hack 默认引入 styles/vars.less 文件

```css
// vars.less 定义颜色变量
@primaryColor: rgb(86, 173, 255);

// 然后可以在任意 .less 文件消费变量
.desc {
  color: @primaryColor;
}
```

## msGzip

- 类型：boolean
- 默认值：true

默认开启静态 gzip 加速，静态压缩文件有：['js', 'css', 'html', 'json', 'ico', 'svg']

## extraBabelPlugins

PRODUCTION ? [] : ['babel-plugin-dynamic-import-node'],

## resourceFreight:

'cdn',

# 配置

##
