---
title: help
toc: content
order: 11
group:
  title: 命令
  order: 2
---

## help

显示命令的帮助

```bash
$ cloud-cli help
Usage: cli <command> [option]

$ cloud-cli -v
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
