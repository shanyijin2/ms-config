---
title: git 提交检查
toc: content
order: 8
group:
  title: 工具
  order: 1
---

### 建议

- 在 git 提交工作流 commit-msg 钩子中开启

### 配置

- .husky/commit-msg 做如下配置，

```bash
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

npx ms-cli verify-commit $1
```

### 规约示例

```bash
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
