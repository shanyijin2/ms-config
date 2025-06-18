---
title: eslint
toc: content
order: 1
group:
  title: Lint
  order: 2
---

## eslint

基本使用

```js
// .eslintrc.js
const msEslint = require('@msxf/umiconfig/lib/eslint');

module.exports = {
  ...msEslint
};
```

定制规则

```js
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
