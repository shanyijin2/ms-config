---
title: stylelint
toc: content
order: 5
group:
  title: Lint
  order: 2
---

## stylelint

基本使用

```js
// .stylelintrc.js
const msStylelint = require('@msxf/umiconfig/lib/stylelint');

module.exports = {
  ...msStylelint
};
```

定制规则

```js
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
