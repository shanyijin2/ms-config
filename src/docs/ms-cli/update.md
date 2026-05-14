---
title: 项目升级
toc: content
order: 10
group:
  title: 工具
  order: 1
---

### 项目升级

支持两种功能

- `yarn` 项目改造成 `pnpm` 项目
- 升级到最新的稳定版本

```bash
$ cloud-cli u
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
