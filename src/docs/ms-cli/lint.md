---
title: lint
toc: content
order: 7
group:
  title: 命令
  order: 2
---

## lint

lint 用于检查及修正代码是否符合规则。

```bash
$ cloud-cli lint --fix
```

- 支持只校验 js、ts、tsx、jsx 类型文件：

```bash
$ cloud-cli lint --eslint-only
```

- 支持只校验 css、less 等样式文件：

```bash
$ cloud-cli lint --stylelint-only
```

- 支持校验 cssinjs 模式校验：

```bash
$ cloud-cli lint --stylelint-only --cssinjs
```
