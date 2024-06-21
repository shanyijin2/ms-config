---
title: msxf/umiconfig
order: 1
toc: content
group:
  title: 配套工具
  order: 3
---

# msxf/umiconfig

eslint、sylelint、commitlint等 Linter 和规则包众多且零散，全部安装它们会给项目增加十几个依赖，接入及后续升级成本都比较高。因此我们封装了 `@msxf/umiconfig` 这个 npm 包，它收敛屏蔽了这些依赖和配置细节，提供简单的Node.js API，让项目能够一键接入、一键扫描、一键修复，并为项目配置 git commit 卡口

## 安装

```
yarn add @msxf/umiconfig
# or
npm install @msxf/umiconfig
```

## 使用

### 1、umi/config配置

引入路由和代理即可使用，内部预置了umi的 <a href="https://gitlab.msxf.com/mscloud/cloud-config/blob/umi3-config/src/config/index.tsx" target="_blank">常用配置</a> 和webpack配置、分包、typings-for-css、swaggger文档对接等

```
// config/config.ts

import { defineConfig } from '@msxf/umiconfig';
import { routes } from '../src/routes/config';

const config = defineConfig({
  title: '',
  routes,
  proxy: {},
  // 此外qinakun项目需要处理样式问题
  lessLoader: {
    javascriptEnabled: true,
    modifyVars: {
      '@ant-prefix': ''
    }
  },
  qiankun: {
    slave: {}
  }
});

export default config;
```

### 2、eslint

#### 2.1、基本使用

```| pure
// .eslintrc.js

const { msEslint } = require('@msxf/umiconfig')
module.exports = {
  ...msEslint
}
```

#### 2.2、定制规则

```| pure
// .eslintrc.js

const { msEslint } = require('@msxf/umiconfig');

module.exports = {
  ...msEslint,
  rules: {
    ...msEslint.rules,
    'react/no-array-index-key': 0
    'react-hooks/exhaustive-deps': '0'
  }
};
```

### 3、prettier

#### 3.1、基本使用

```| pure
// .prettierrc.js

const { msPrettierrc } = require('@msxf/umiconfig')
module.exports = {
  ...msPrettierrc,
};
```

#### 3.2、定制规则

```| pure
// .prettierrc.js

const { msPrettierrc } = require('@msxf/umiconfig')
module.exports = {
  ...msPrettierrc,
  semi: true
};

```

### 4、stylelint

#### 4.1、基本使用

```| pure
// .stylelintrc.js

const { msStylelint } = require('@msxf/umiconfig')
module.exports = {
  ...msStylelint
};
```

#### 4.2、定制规则

```| pure
// .stylelintrc.js

const { msStylelint } = require('@msxf/umiconfig')
module.exports = {
  ...msStylelint
  rules: {
     ...msStylelint.rules,
    'no-descending-specificity': null,
  },
};
```

### 5、git-commit

#### 5.1、基本使用

- 1.引入lint-staged配置

```| pure
// .lintstagedrc.js

const { msLintstagedrc } = require('@msxf/umiconfig');
module.exports = {
  ...msLintstagedrc
};

```

- 2.配置package.ison，安装依赖之后会在项目中快速的初始化一个husky。

```| pure
// package.json
{
  "scripts": {
    "prepare": "husky install",
    ...
  }
  ...
}

```

- 3.husky配置

```
npx husky add .husky/pre-commit "npx lint-staged"
```

之后代码每次提交会经过tsconfig、stylelint、eslint、prettier校验 :::warning不建议但允许紧急情况使用`git commit -m<message> -n` 跳过校验 :::
