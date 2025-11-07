---
title: prettier
toc: content
order: 3
group:
  title: Lint
  order: 2
---

## prettier

基本使用

```js
// .prettierrc.js
const msPrettierrc = require('@msxf/umiconfig/lib/prettierrc');

module.exports = {
  ...msPrettierrc
};
```

定制规则

```js
// .prettierrc.js
const msPrettierrc = require('@msxf/umiconfig/lib/prettierrc');

module.exports = {
  ...msPrettierrc,
  semi: true
};
```
