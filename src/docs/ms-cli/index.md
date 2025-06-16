---
order: 1
---

# 工具

## ms-cli create|c [app-name]

根据项目模板快速创建项目

- umi4 模板 `推荐`
- umi3 模板
- devops 模板(umi4) `推荐`
- devops 模板

## ms-cli node [options]

node 版本切换工具

仅建议在 bash 环境下使用切换命令

```bash
$ ms-cli node 20 -g
20
done  - 全局切换成功，请重新打开终端验证。若版本不正确请检查 ~/.bash_profile 文件中是否有配置自动执行node

$ ms-cli node list
info  - MS CLI 全局 Node 功能：已关闭
info  - 当前版本：v22.14.0
info  - 当前生效的源：C:\Program Files\nodejs\node.exe
info  - 支持的 Node 版本如下：
┌────────────────────┬────────────────────┬──────────────────┬────────────────┐
│ command(current)   │ command(global)    │ version          │ installed      │
├────────────────────┼────────────────────┼──────────────────┼────────────────┤
│ ms-cli node 22     │ ms-cli node 22 -g  │ v22.14.0         │ no             │
├────────────────────┼────────────────────┼──────────────────┼────────────────┤
│ ms-cli node 22.11  │ ms-cli node 22.11… │ v22.11.0         │ no             │
├────────────────────┼────────────────────┼──────────────────┼────────────────┤
│ ms-cli node 20     │ ms-cli node 20 -g  │ v20.18.0         │ yes            │
├────────────────────┼────────────────────┼──────────────────┼────────────────┤
│ ms-cli node 19     │ ms-cli node 19 -g  │ v19.0.0          │ no             │
├────────────────────┼────────────────────┼──────────────────┼────────────────┤
│ ms-cli node 18     │ ms-cli node 18 -g  │ v18.12.0         │ no             │
├────────────────────┼────────────────────┼──────────────────┼────────────────┤
│ ms-cli node 16     │ ms-cli node 16 -g  │ v16.19.0         │ no             │
├────────────────────┼────────────────────┼──────────────────┼────────────────┤
│ ms-cli node 16.13  │ ms-cli node 16.13… │ v16.13.2         │ no             │
├────────────────────┼────────────────────┼──────────────────┼────────────────┤
│ ms-cli node 14     │ ms-cli node 14 -g  │ v14.17.0         │ no             │
├────────────────────┼────────────────────┼──────────────────┼────────────────┤
│ ms-cli node 14.15  │ ms-cli node 14.15… │ v14.15.0         │ no             │
├────────────────────┼────────────────────┼──────────────────┼────────────────┤
│ ms-cli node 10     │ ms-cli node 10 -g  │ v10.16.3         │ no             │
├────────────────────┼────────────────────┼──────────────────┼────────────────┤
│ ms-cli node 8      │ ms-cli node 8 -g   │ v8.12.0          │ no             │
└────────────────────┴────────────────────┴──────────────────┴────────────────┘
```

## ms-cli jscpd [options]

重复代码检测工具

仅建议在 git 提交工作流 pre-commit 钩子中 或 npm poststart 钩子中开启

- 检查范围 src
- 重复阈值 5%，支持 --threshold 参数修改默认阈值
- 忽略 .gitignore 配置命中的文件
- 起始检测最小代码行数 10
- 支持文件类型
  - javascript
  - typescript
  - less
  - css
  - sass
  - scss
  - json
  - jsx
  - tsx
  - markdown

.husky/pre-commit 做如下配置，开启校验

```sh
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# git环境确保颜色正常输出
export FORCE_COLOR=1

# 执行代码查重: 代码总重复率需要10%
npx ms-cli jscpd --threshold 10

# 继续执行文件命名校验
npx ms-cli check-naming

# 执行lint-staged
npx lint-staged
```

## ms-cli check-naming

`1.0.18`

文件命名检测工具

仅建议在 git 提交工作流 pre-commit 钩子 或 npm poststart 钩子中开启

1. 关于目录

- 指定校验 src 目录
- 指定校验文件目录 components, constants, models, pages,routes, service,utils, styles, hooks
- 约定 `pages` 为路由目录
- 约定 `components` 为组件目录
- 约定 `__tests__` 为测试目录
- 组件目录以`大驼峰`命名，不能包含 下划线、中划线等特殊字符
- 路由目录以`小驼峰`命名，不能包含 下划线、中划线特等殊字符
- 其他目录以`小驼峰`命名，不能包含 下划线、中划线特等殊字符
- 测试目录约定定义在测试对象同级，且以 `__tests__` 命名

2. 关于文件

- 约定以 (index|data|config|util|use[A-Z][a-zA-Z]).(ts|tsx) 命名的文件，为免校验文件
- 路由组件 .jsx, .tsx 以`小驼峰`命名，不能包含下划线、中划线等特殊字符
- 组件文件 .jsx, .tsx 以`大驼峰`命名，不能包含下划线、中划线等特殊字符
- 普通文件 .less, .ts, .js .svg, .png, .json 等，以`小驼峰`命名，不能包含下划线、中划线等特殊字符

3. 关于代码行数`1.0.22`

- 约定检查代码文件：.tsx, .ts, .jsx, .js, .less, .sass, .css, .json, .html, .ejs
- 校验阈值：大于 **350** 触发 warn 提示，大于 **500**（Devops 1024 代码评审规定）触发 error 提示
- 特殊的，如果文件无法进行逻辑拆分，可在文件顶部添加注释跳过代码行数检查

```
// @check-naming-nocheck

or 与 ts 检查同时使用

// @ts-nocheck
// @check-naming-nocheck
```

4. - .husky/pre-commit 添加配置，开启校验

```sh
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# git环境确保颜色正常输出
export FORCE_COLOR=1

# 执行代码查重: 代码总重复率需要10%
npx ms-cli jscpd --threshold 10

# 继续执行文件命名校验
npx ms-cli check-naming

# 执行lint-staged
npx lint-staged
```

参考结构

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

## ms-cli test

单元测试工具

- 支持 jest 参数配置
- 支持 单元测试、快照测试
- 内置依赖 jest、@testing-library/react、@testing-library/jest-dom 断言

```bash

$yarn test
info  - generate files
 PASS  src/utils/reverseApiData.test.ts

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
Snapshots:   0 total
Time:        0.894 s, estimated 1 s
Ran all test suites.
```

推荐将测试文件和被测模块放在同一级目录，这样可以方便查看测试文件以便理解模块的功能

#### 单元测试

```ts
.
└── utils
    ├── reverseApiData.test.tss
    └── reverseApiData.ts

// utils/reverseApiData.ts
export async function reverseApiData(url: string, fetcher = fetch) {}
```

```ts
import { reverseApiData } from './reverseApiData';

// 测试用例名字表明测试的目的
test('reverseApiData use fetcher to request url', async () => {
  // 测试用例以 3A 的结构来写

  // Arrange 准备阶段，准备 mock 函数或者数据
  const fetcher = jest.fn().mockResolvedValue({
    json: () => Promise.resolve()
  });

  // Act 执行被测对象
  await reverseApiData('https://api.end/point', fetcher);

  // Assert 断言测试结果
  expect(fetcher).toBeCalledWith('https://api.end/point');
});
```

#### UI 测试

- 使用 jest 的 snapshot

```ts
// /Greet/Greet.test.tsx
import { render } from '@testing-library/react';
import React from 'react';
import Greet from './Greet';

test('renders Greet without name by snapshot', () => {
  const { container } = render(<Greet />);
  expect(container).toMatchSnapshot();
});
```

执行 ms-cli test 后会在测试用例同级目录会生成 **\_\_snapshots\_\_** 文件夹和用例的 snapshot，请加入到版本管理中。

- 使用 jest 的 inline snapshot

```ts
// /Greet.test.tsx
test('renders Greet without name by inline snapshot', () => {
  const { container } = render(<Greet />);

  expect(container).toMatchInlineSnapshot();
});
```

组件行为判断

```ts
// Greet.test.tsx
test('Greet click', async () => {
  const onClick = jest.fn();
  const { container } = render(<Greet onClick={onClick} />);

  const greetDom = screen.getByText('Anonymous');
  await fireEvent.click(screen.getByText(/hello/i));

  expect(onClick).toBeCalledTimes(1);
});
```

更多 <a href="https://github.com/testing-library/jest-dom" target="_blank">断言 API</a>

## ms-cli update|u

ms-cli update|u 项目升级，支持两种功能

- 升级到最新的稳定版本
- yarn 项目改造成 pnpm 项目

```bash
$ ms-cli u
✔ Waiting for file write...
done  - 更新文件已下载到当前目录。
? 更新类型: 升级pnpm
info  - Deleted .npmrc
warn  - .yarnrc does not exist
warn  - yarn.lock does not exist
info  - Copied: .npmrc
info  - Copied: .eslintignore
info  - Copied: .eslintrc.js
info  - Copied: .prettierignore
info  - Copied: .prettierrc.js
info  - Copied: .stylelintrc.js
info  - Copied: .lintstagedrc.js
info  - Copied: .editorconfig
info  - Copied: .gitignore
info  - Copied: .gitattributes
info  - Copied: jest.config.ts
info  - Copied: tsconfig.json
info  - Copied: typings.d.ts
done  - 更新完成
? 依赖安装:
  是
> 否
```

## ms-cli preview

ms-cli preview 命令会在本地启动一个静态 Web 服务器，将 dist 文件夹运行在 http://127.0.0.1:4172, 用于预览`构建后产物`, 支持 proxy、mock 等设置。

--port 服务的运行端口， --host 服务运行的 hostname。

:::info{title=注意}

qiankun: { // 预览时需要关掉 qiankun 配置 slave: {} }

:::

```bash
$ ms-cli preview
#  or
$ ms-cli preview --port 4172

```

现在 preview 命令会将服务器运行在 http://127.0.0.1:4172.

以下用户配置在 preview 时也会生效

- proxy
- https
- mock

## ms-cli verify-commit

commit message 信息验证插件，通常和 husky 搭配使用。

- .husky/commit-msg 做如下配置，

```sh
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

npx ms-cli verify-commit $1
```

- 规约示例

```sh
commit message 请按照如下规约提交.
<关键字>(<可选项-模块>): <描述>
Examples:
  以下示例 commit-msg 括号及括号中的内容为可选的
  feat(运维授权): 新增xx
  fix(运维授权): 修复xx
  chore(运维授权): 更新xx
  types(运维授权): 类型xx
  style(运维授权): 样式xx
  merge(运维授权): 合并xx
  build(运维授权): 构建xx
  test(运维授权): 测试xx
  docs(运维授权): 注释xx
  revert(运维授权): 恢复xx
  refactor(运维授权): 重构xx
  perf(运维授权): 性能优化
```

## ms-cli generate|g

继承 umi generate 的增量生成文件工具

不加任何参数时会给交互式的生成器选择。

```bash
$ ms-cli g
# 或
$ ms-cli generate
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

```
# 生成路由文件
$ ms-cli g page index --typescript --less
```

## ms-cli clean

解决项目依赖问题，实现一键清空重装
