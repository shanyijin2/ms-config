---
title: 安装
order: 1
group:
  title: 快速上手
  order: 1
---

:::success{title="写在前面"}

联系 [前端人员](https://www.feishu.cn/invitation/page/add_contact/?token=387s2ed7-215c-4123-b729-3da75a3fcb45) 可以帮助你处理使用过程中的任意问题

:::

### 环境准备

1. 安装 node。

首先得有 node，并确保 node 版本是 16.19 或以上，进入马消 **软件超市** 选择 **_node-v22.14.0-x64_** 版本安装

2. 镜像切换

```bash
# 马上消费镜像
npm config set registry http://npm.msxf.com
```

3. 安装 包管理工具 pnpm

公司网络使用高峰期可能会导致安装中断，安装中断可重试解决

```bash
# 推荐使用 pnpm
$ npm install --global pnpm

# 查看版本
$ pnpm -v
10.6.4
```

### 创建项目

1. 先找个地方建个空目录。 （马消电脑建议在 E 盘规划）

```bash
$ mkdir myapp && cd myapp
```

2. 初始化项目

```bash
$ pnpm dlx @msxf/ms-cli create appname
? 请选择开发脚手架: react
? 请选择开发项目: umi4模板
? 请输入项目名称(例: audit) testApp
? 请输入项目简介: (例: 审计前管项目) testApp
✔ Waiting for file write...

Successfully created project appname

```

3. 全局安装 `@msxf/ms-cli` **（可选）**

- pnpm dlx 是 pnpm 提供的一个用于临时下载并执行 npm 包的命令，适合一次性任务。
- 如果需要多次执行命令，可以先安装 `@msxf/ms-cli`，然后通过 `cloud-cli create appname` 省略下载过程，快速初始化项目

```bash
## 安装
$ pnpm add -g @msxf/ms-cli@latest
## 验证
$ cloud-cli -v
v1.3.7
## 使用
$ cloud-cli create appname


## 如果安装成功但是验证失败，则需要添加 pnpm 环境变量
## 获取pnpm 环境变量
$ pnpm root -g
C:\Users\username\AppData\Local\pnpm\global\5\node_modules
## 添加 C:\Users\username\AppData\Local\pnpm 到用户环境变量
```

### 参数选项

使用 `cloud-cli` 创建项目时，可用的参数如下：

|   option   | description                                                  |
| :--------: | :----------------------------------------------------------- |
| `开发框架` | `React \| Vue（废弃）`                                       |
| `项目版本` | `umi4 模板 \| umi3 模板 \| devops 模板 \| devops 模板(umi4)` |
| `项目名称` | 项目 package.json 中的 name 字段                             |
| `项目简介` | 项目 package.json 中的 description 字段                      |

### 启动项目

执行 `pnpm start` 命令

> 项目请使用 hosts 配置的域名，如 dev4.msxfyun.test 访问

```bash
$ pnpm start
pnpm run v1.22.19
$ pnpm start:test
$ cross-env UMI_ENV=test cloud-cli dev
info  - cloud-cli V1.0.17
info  - msResourceFreight
info  - Umi v4.1.8
info  - Preparing...
info  - modifyMsxfDevToolLoadingHTML
info  - msCompression
info  - msTypingsCss
[HPM] Proxy created: /api/  -> http://mscloud-dev7.msxf.msxfyun.test/
        ╔════════════════════════════════════════════════════╗
        ║ App listening at:                                  ║
        ║  >   Local: http://localhost:8000                  ║
ready - ║  > Network: http://172.17.164.182:8000             ║
        ║                                                    ║
        ║ Now you can open browser with the above addresses↑ ║
        ╚════════════════════════════════════════════════════╝
```

### 部署发布

1. 执行 `pnpm build` 命令，

```bash
> umi build
event - compiled successfully in 1179 ms (567 modules)
event - build index.html
```

产物默认会生成到 `./dist` 目录下，

```
./dist
├── index.html
├── umi.css
└── umi.js
```

完成构建后，就可以把 dist 目录部署到服务器上了。

### 修改系统代理（可选）

绑定本机 ip 到指定域名（马上云、devops 前端关注）

复制系统`C:\Windows\System32\drivers\etc`下的 **hosts**文件到桌面，修改完成之后在替换源文件

- 新增如下配置

```
# 金融云测试环境域名以 .msxfcloud.test 结尾
127.0.0.1   dev1.msxfcloud.test
# 马上云测试环境域名以 .msxf.msxfyun.test 结尾
127.0.0.1   dev1.msxf.msxfyun.test


127.0.0.1       localhost
127.0.0.1       dev4.msxfyun.test
127.0.0.1       dev1.msxfcloud.test
127.0.0.1       dev3.msxfalb.test
```

:::info{title=注意}

第一次修改 hosts 文件请联系《维科之家》**桌面运维**同事协助修改

:::
