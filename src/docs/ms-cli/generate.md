---
title: 文件增量生成
toc: content
order: 16
group:
  title: 工具
  order: 1
---

### 继承 umi generate 的增量生成文件工具

不加任何参数时会给交互式的生成器选择。

```bash
$ cloud-cli g
# 或
$ cloud-cli generate
info  - msResourceFreight
? Pick generator type » - Use arrow-keys. Return to submit.
>   Create Pages -- Create a umi page by page name
    Enable Prettier -- Setup Prettier Configurations
    Enable Tailwind CSS -- Setup Tailwind CSS configuration
    Enable Dva -- Configuration, Dependencies, and Model Files for Dva
    Generate Component -- Generate component boilerplate code
    Generate mock -- Generate mock boilerplate code
    Enable E2E Testing with Cypress -- Setup Cypress Configuration
    Generator api -- Generate api route boilerplate code
    Generate Precommit -- Generate precommit boilerplate code
```

也可以指定参数。

```bash
# 生成路由文件
$ cloud-cli g page index --typescript --less
```
