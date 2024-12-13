const prettier = require('@umijs/fabric/dist/prettier');
module.exports = {
  ...prettier,
  // 不删除未使用依赖
  organizeImportsSkipDestructiveCodeActions: true,
  // 保存末尾分号
  trailingComma: 'none',
  // 使用分号
  semi: true
};
