---
order: 1
---

# 命令

## ms-cli v

查看 ms-cli 版本，等同于 ms-cli V | -V | -v。

```
$ ms-cli v
V1.0.18
```

## ms-cli help

显示命令的帮助

```bash
$ ms-cli help
Usage: cli <command> [option]

$ ms-cli -v
Usage: cli <command> [option]

Options:
  -V, --version                  output the version number
  -h, --help                     display help for command

Commands:
  v|V
  dev                            Start development server
  build                          Build the project
  deadcode                       检测死代码
  verify-commit <message...>     commit message 校验
  check-naming                   文件命名检测
  generate|g                     文件生成，参考umi
  mfsu [options] <name>          执行 mfsu
  lint                           lint检查
  test                           运行测试用例
  setup                          项目升级
  jscpd [options]                重复代码检测
  preview                        预览dist文件
  clean                          清空 node_modules, yarn.lock, and pnpm.lock files (if present)
  run                            运行 TypeScript 和 ESM 文件
  create|c [options] <app-name>  新建项目
  help [command]                 display help for command

```

## ms-cli dev

启动在浏览器中运行的开发服务器，并监视源文件变化，自动热加载。

```bash
$ ms-cli dev
```

默认使用 8000 端口，如果 8000 端口被占用，将会使用 8001 端口，以此类推。 你可以通过 env 文件配置环境变量 PORT 来指定开发端口号。

```bash
ms-cli dev
$ cross-env UMI_ENV=test ms-cli dev
info  - ms-cli V1.0.15
info  - msResourceFreight
info  - Umi v4.1.8
info  - Preparing...
info  - modifyMsxfDevToolLoadingHTML
info  - msGzip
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

## ms-cli build

编译构建 web 产物。通常需要针对部署环境，做特定的配置和环境变量修改。相关详情，请查阅部署。

```
$ umi build

✔ Webpack
  Compiled successfully in 5.54s

  DONE  Compiled successfully in 5547ms

Build success.
✨  Done in 9.77s.
```

默认产物输出到项目的 dist 文件夹，你可以通过修改配置 outputPath 指定产物输出目录。 默认编译时会将 public 文件夹内的所有文件，原样拷贝到 dist 目录

## ms-cli setup

初始化项目，会做临时文件的生成等操作。通常在 package.json 的 npm 的 `postinstall`|`prepare` 钩子里设置。

```json
{
  "scripts": { "postinstall": "umi setup" }
}
```

## ms-cli lint

lint 用于检查及修正代码是否符合规则。

```
支持只校验 js、ts、tsx、jsx 类型文件： ms-cli lint --eslint-only

支持只校验 css、less 等样式文件： ms-cli lint --stylelint-only

支持校验 cssinjs 模式校验： ms-cli lint --stylelint-only --cssinjs

修正代码：ms-cli lint --fix
```
