---
title: dev
toc: content
order: 1
group:
  title: 命令
  order: 2
---

## dev

启动在浏览器中运行的开发服务器，并监视源文件变化，自动热加载。

```bash
$ cloud dev
```

默认使用 8000 端口，如果 8000 端口被占用，将会使用 8001 端口，以此类推。 你可以通过 `env` 文件配置环境变量 PORT 来指定开发端口号。

```bash
cloud-cli dev
$ cross-env UMI_ENV=test cloud-cli dev
info  - cloud-cli V1.0.15
info  - msResourceFreight
info  - Umi v4.1.8
info  - Preparing...
info  - modifyMsxfDevToolLoadingHTML
info  - msCompression
info  - msTypingsCss
[HPM] Proxy created: /portal  -> http://mscloud-dev4.msxf.msxfyun.test
[HPM] Proxy created: /noauth  -> http://mscloud-dev4.msxf.msxfyun.test
        ╔════════════════════════════════════════════════════╗
        ║ App listening at:                                  ║
        ║  >   Local: http://localhost:8010                  ║
ready - ║  > Network: http://172.17.164.182:8010             ║
        ║                                                    ║
        ║ Now you can open browser with the above addresses↑ ║
        ╚════════════════════════════════════════════════════╝
```

开启开发服务会提供一个 Network 的链接，你可以在能访问到你当前运行设备的其他设备中预览页面。

:::info

马上云项目需要使用 hosts 域名进行访问

:::
