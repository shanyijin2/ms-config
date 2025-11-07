---
title: 贡献指南
order: 2
group:
  title: 其他
  order: 5
---

# 贡献指南

这篇指南会指导如何参与到 `ms-configs-fe` 的开发中来，请你在开发之前花几分钟来阅读一遍这篇指南。

该站点使用 `dumi` 组件研发解决方案，打包工具使用的是推荐 `father` 而不是 `webpack`，核心原因是 <a href="https://github.com/umijs/father-next/blob/master/docs/guide/build-mode.md" target="_blank">bundless 构建模式</a>，相关的配置项目请看 <a href="https://d.umijs.org/" target="_blank">dumi 文档</a> 和 <a href="https://github.com/umijs/father-next/blob/master/docs/guide/index.md" target="_blank">father 文档</a>。

代码风格检查，基于 `@umijs/fabric` 的 `eslint` 和 `prettier` 配置，`huksy` 提供 git hooks 功能，`lintstaged` 只检查本次 commit 提交的代码。

## 目录结构

这里罗列了 Umi 项目中约定（或推荐）的目录结构，在项目开发中，请遵照这个目录结构组织代码。

```bash
.
├── .dumi                 dumi框架自动生成
├── .husky                git hooks 在各个阶段执行命令的配置
│ ├── pre-commit          git hooks 在 pre-commit 阶段执行命令的配置
│ └── commit-msg          git hooks 在 commit-msg 阶段执行命令的配置
├── public                文档打包之后不做处理，直接复制到 dist 目录
├── packages              monorepo目录
│ ├── ms-cli              脚手架目录，独立打包发布
│ ├── mslint-plugins      eslint目录，独立打包部署
│ └── umi-config          基于umi封装业务配置、插件
├── src
│ └── docs                站点文档目录，dumi会扫描该目录下的 md 文件生成文档，采用约定式生成路由
├── .dumirc.ts            dumi配置文件
├── .editorconfig         配置文件，统一末尾换行符为 lf
├── .env                  环境变量
├── .eslintignore         为仓库配置 eslint 忽略文件
├── .eslintrc.js
├── .fatherrc.ts          father配置文件，组件库打包工具，默认使用 bundless 模式
├── .gitignore            为仓库配置 git 忽略文件
├── .lintstagedrc.js      git hooks 提交只检查 staged 文件，不用全项目检查
├── .prettierrc.js
├── .prettierignore       为仓库配置 prettier 忽略文件
├── .stylelintrc
├── commitlint.config
├── .npmrc
├── lerna.json            大仓多包管理配置
├── tsconfig.base.json    ts 基础配置文件
├── tsconfig.json         ts 项目配置文件
├── typing.d.ts           整个项目公共类型声明文件
├── package.json
├── pnpm-lock.yaml
└── README.md
```

## 开发流程

在你 clone 了 <a href="http://devops.msxf.local/appcube/codelab/branch/gc-configs-fe" target="_blank">m-configs-fe 代码</a> 并且使用 `pnpm install` 安装完依赖后，你还可以运行下面几个常用的命令：

- `pnpm start` 在本地运行文档网站
- `pnpm build` 构建 antd-ms 的 esm 版本到 lib/esm 目录
- `pnpm build:docs` 构建 antd-ms 的静态文档网站代码到 dist 目录
- `pnpm lint` 检查代码风格

### 参与开发

:::warning

所有的工具或方法命名都必须以 `ms` 开头，命名使用**小写-小写**风格。

:::

1. 以 `ms-myutil` 组件为例，基于 `dev-master` 新建 `dev-ms-myutil` 分支。

```shell
# 在 dev-master 分支下，同步远端分支
git fetch
# 拉取远端分支进行开发
git checkout -b dev-ms-myutil
```

2. 在 `packages/ms-cli/src` 下创建`ms-myutil`目录，目录结构如下，组件 API 命名请参考<a href="https://github.com/ant-design/ant-design/wiki/API-Naming-rules" target="_blank"> API 规范 </a>。

```bash
└── ms-myutil
  ├── myutil.ts                 代码
  ├── index.ts                  导出口，包含组件代码和 少量 ts 类型
  ├── types.ts                  类型（可选）
  └── index.md                  文档
```

3. 在 `src/init.ts` 集成工具

4. `pnpm commit` 按照提示填写 <a href="/guide/standard#git-message-规范" target="_blank">Git Message 规范</a>。

```shell
pnpm commit
# or
git commit -m "feat(ms-myutil): 新增myutil工具方法"
```

5. 合并到 `dev-master` 分支中，并删除 feature 分支。

```shell
git checkout dev-master
git merge dev-ms-myutil
# 删除本地和远程分支
git branch -D dev-ms-myutil
git push origin --delete dev-ms-myutil
```

## 版本发布

- 非正式版本的发布都在 `dev-ms-xxx`分支操作
- 正式版本的发布都在`dev-master` 分支中操作：

### 自动发布

- 发布正式版本号：运行 `pnpm release`

- 发布先行版本号：运行 `pnpm release:beta`

仓库中已集成好 `standard-version`，会根据 `Git Message` 自动升级版本号，策略如下。

- 主版本号：当 Git Message 中含 `BREAKING CHANGE` 会自增
- 次版本号：当 Git Message 中含 `type=feat` 会自增。
- 修订号：当 Git Message 中含 `type=fix` 会自增。

### 手动发布

1. 手动升级版本号，请遵守 <a href="/guide/standard#版本号规范" target="_blank">版本号规范</a>。

2. `git commit -m "chore(release): 2.0.0"`，注意一定要按照规范写 message。

3. 运行 `npm publish`，构建代码并推送到马上消费镜像仓库。

4. 打版本 tag `git tag -a v2.0.0`。

5. 推送到 gitlab，`git push --follow-tags`。

:::info{title=首次发布}

如果是第一次发布需要先添加账户 `npm adduser --registry http://npm.msxf.com` 按照提示注册账号信息

:::

## 文档发布

请前往 <a href="http://devops.msxf.local/appcube/dp-front/pipeline/build?appName=gc-configs-fe&view=board" target="_blank">devops->金融马上云->流水线->gc-configs-fe</a> 创建新的流水线来发布文档。

- 构建分支 `dev-master`
- 部署环境 `dev4`
