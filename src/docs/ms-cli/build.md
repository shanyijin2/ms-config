---
title: build
toc: content
order: 3
group:
  title: 命令
  order: 2
---

## build

编译构建 web 产物。通常需要针对部署环境，做特定的配置和环境变量修改。相关详情，请查阅部署。

```bash
$ cloud-cli build

✔ Webpack
  Compiled successfully in 5.54s

  DONE  Compiled successfully in 5547ms

Build success.
✨  Done in 9.77s.
```

默认产物输出到项目的 `dist` 文件夹，你可以通过修改配置 outputPath 指定产物输出目录。 默认编译时会将 `public` 文件夹内的所有文件，原样拷贝到 `dist` 目录
