---
title: 生产预览
toc: content
order: 16
group:
  title: 工具
  order: 1
---

## cloud-cli preview

cloud-cli preview 命令会在本地启动一个静态 Web 服务器，将 dist 文件夹运行在 http://127.0.0.1:4172, 用于预览`构建后产物`, 支持 proxy、mock 等设置。

--port 服务的运行端口， --host 服务运行的 hostname。

:::info{title=注意}

qiankun: { // 预览时需要关掉 qiankun 配置 slave: {} }

:::

```bash
$ cloud-cli preview
#  or
$ cloud-cli preview --port 4172

```

现在 preview 命令会将服务器运行在 http://127.0.0.1:4172.

以下用户配置在 preview 时也会生效

- proxy
- https
- mock
