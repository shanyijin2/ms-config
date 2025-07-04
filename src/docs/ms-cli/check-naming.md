---
title: 文件命名检查
toc: content
order: 6
group:
  title: 工具
  order: 1
---

### 建议

- 在 git 提交工作流 pre-commit 钩子 或 npm poststart 钩子中开启

### 文件命名规约

#### 关于目录

- 指定校验 src 目录
- 指定校验文件目录 components, constants, models, pages,routes, service,utils, styles, hooks
- 约定 `pages` 为路由目录
- 约定 `components` 为组件目录
- 约定 `__tests__` 为测试目录
- 组件目录以`大驼峰`命名，不能包含 下划线、中划线等特殊字符
- 路由目录以`小驼峰`命名，不能包含 下划线、中划线特等殊字符
- 其他目录以`小驼峰`命名，不能包含 下划线、中划线特等殊字符
- 测试目录约定定义在测试对象同级，且以 `__tests__` 命名

#### 关于文件

- 约定以 (index|data|config|util|use[A-Z][a-zA-Z]).(ts|tsx) 命名的文件，为免校验文件
- 路由组件 .jsx, .tsx 以`小驼峰`命名，不能包含下划线、中划线等特殊字符
- 组件文件 .jsx, .tsx 以`大驼峰`命名，不能包含下划线、中划线等特殊字符
- 普通文件 .less, .ts, .js .svg, .png, .json 等，以`小驼峰`命名，不能包含下划线、中划线等特殊字符

#### 关于代码行数`1.0.22`

- 约定检查代码文件：.tsx, .ts, .jsx, .js, .less, .sass, .css, .json, .html, .ejs
- 校验阈值：大于 **350** 触发 warn 提示，大于 **500**（Devops 1024 代码评审规定）触发 error 提示
- 特殊的，如果文件无法进行逻辑拆分，可在文件顶部添加注释跳过代码行数检查

```ts
// @check-naming-nocheck

or 与 ts 检查同时使用

// @ts-nocheck
// @check-naming-nocheck
```

#### 配置

- .husky/pre-commit 添加配置，开启校验

```bash
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# git环境确保颜色正常输出
export FORCE_COLOR=1

# 执行代码查重: 代码总重复率需要10%
npx cloud-cli jscpd --threshold 10

# 继续执行文件命名校验
npx cloud-cli check-naming

# 执行lint-staged
npx lint-staged
```

#### 参考结构

```bash
├── src
│   ├── components                  // 项目内公共组件目录
│   │   └── Demo                    // 组建目录大驼峰命名
│   │      ├── components           // 存在两个及以上子组件时需存放于components下(可选)
│   │      ├── DemoChild.tsx        // 子组件
│   │      ├── index.tsx
│   │      ├── useTable.(ts|x)      // 逻辑封装
│   │      ├── config.(ts|x)        // 组件配置
│   │      ├── data.(ts|x)          // 组件数据
│   │      ├── type.ts              // 类型定义
│   │      ├── style.less           // 样式
│   │      ├── style.less.d.ts      // msTypingsCss插件生成
│   │      └──__tests__             // 组件测试目录
│   │          ├── __snapshots__    // 快照文件目录
│   │          ├── demo.test.tsx    // 快照测试 xxx.test.(ts|x)
│   │          ├── index.test.tsx   // UI测试1 xxx.test.(ts|x)
│   │          ├── child.test.tsx   // UI测试2 xxx.test.(ts|x)
│   │          └── config.ts        // 测试文件使用的配置或方法，小驼峰命名
│   │
│   ├── constants                   // 公共变量目录
│   │   ├── index.ts                //小驼峰格式
│   │   ├── constants.ts            //小驼峰格式
│   │   └── config.ts
│   │
│   ├── layouts                     // 布局组件
│   │   ├── components              // 同公共组件目录
│   │   └── SecurityLayout.tsx      // 大驼峰格式
│   │
│   ├── models                      // 全局数据管理
│   │   ├── global.ts
│   │   └── index.ts
│   │
│   ├── hooks                      // 公共hook
│   │   ├── useAppData.ts
│   │   └── useRefresh.ts
│   │
│   ├── pages                       // 页面
│   │   └── list                    // 列表目录 （小驼峰目录方式）
│   │       ├── components          // 同公共组件目录
│   │       └── index.tsx
│   │
│   ├── routes                      // 路由配置
│   │   └── index.ts
│   │
│   ├── utils                       // 公共工具函数方法目录
│   │   └── __tests__               //公共工具函数的测试代码目录
│   │   └── index.ts
│   │
│   ├── service                     // 接口服务ts
│   │   └── api.ts
│   │
│   ├── styles                      // 样式目录
│   │   ├── common.less             // 公共样式
│   │   ├── reset.less              // 重置样式
│   │   └── vars.less               // 全局样式变量
│   │
│   ├── types                       // 类型目录
│   │   ├── index.ts
│   │   ├── common.ts               // 公共类型
│   │   ├── API.d.ts                // declare namespace 定义的接口数据
│   │   ├── xxx.d.ts
│   │   └── .....
│   │
│   ├── app.tsx                     // 入口
│   ├── global.less                 // 全局样式文件
│   ├── loading.tsx                 // 页面按需加载loading
│   ├── overrides.less              // 覆盖第三方库样式，高优先级全局样式文件
│   └── global.ts                   // 公共脚本：如dayjs注入、qiankun环境区分
```
