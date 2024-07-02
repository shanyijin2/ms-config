---
order: 2
---

# Lint

eslint、stylelint、commitlint 等 Linter 和规则包众多且零散，全部安装它们会给项目增加十几个依赖，接入及后续升级成本都比较高。 ms-config 提供一份满足 [Wiki](/wiki/standard-development/html) 约定的配置，以便快速接入

## eslint

基本使用

```
// .eslintrc.js
const msEslint = require('@msxf/umiconfig/lib/eslint');

module.exports = {
  ...msEslint
}
```

定制规则

```
// .eslintrc.js
const msEslint = require('@msxf/umiconfig/lib/eslint');

module.exports = {
  ...msEslint,
  rules: {
    ...msEslint.rules,
    'react/no-array-index-key': 0
    'react-hooks/exhaustive-deps': '0'
  }
};
```

## prettier

基本使用

```
// .prettierrc.js
const msPrettierrc = require('@msxf/umiconfig/lib/prettierrc');

module.exports = {
  ...msPrettierrc,
};
```

定制规则

```
// .prettierrc.js
const msPrettierrc = require('@msxf/umiconfig/lib/prettierrc');

module.exports = {
  ...msPrettierrc,
  semi: true
};

```

## stylelint

基本使用

```
// .stylelintrc.js
const msStylelint = require('@msxf/umiconfig/lib/stylelint')

module.exports = {
  ...msStylelint
};
```

定制规则

```
// .stylelintrc.js
const msStylelint = require('@msxf/umiconfig/lib/stylelint')

module.exports = {
  ...msStylelint
  rules: {
     ...msStylelint.rules,
    'no-descending-specificity': null,
  },
};
```

## lintstage

基本使用

1. 引入 lint-staged 配置

```
// .lintstagedrc.js
const msLintstagedrc = require('@msxf/umiconfig/lib/lintstagedrc');

module.exports = {
  ...msLintstagedrc
};

```

2. husky 配置

```
// pre-commit
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# 执行lint-staged
npx lint-staged
```

之后代码每次提交会经过 tsconfig、stylelint、eslint、prettier 校验

:::error

禁止使用 git 跳过校验

:::
