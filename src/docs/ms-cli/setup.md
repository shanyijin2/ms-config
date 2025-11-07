---
title: setup
toc: content
order: 5
group:
  title: 命令
  order: 2
---

## setup

初始化项目，会做临时文件的生成等操作。通常在 package.json 的 npm 的 `postinstall`|`prepare` 钩子里设置。

```json
{
  "scripts": { "postinstall": "ms-cli setup" }
}
```
