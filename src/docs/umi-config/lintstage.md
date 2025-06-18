---
title: lintstage
toc: content
order: 7
group:
  title: Lint
  order: 2
---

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
