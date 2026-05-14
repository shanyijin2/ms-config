module.exports = {
  extends: [require.resolve('@umijs/fabric/dist/eslint')],
  rules: {
    eqeqeq: 2,
    /** 警告：出现对函数参数的修改或重新赋值 */
    'no-param-reassign': 1,
    /** 警告：变量声明覆盖行为 */
    '@typescript-eslint/no-shadow': 1,
    /** 禁用：三元嵌套 */
    'no-nested-ternary': 2,
    /** 关闭：a标签使用 target="_blank" 属性的安全漏洞提示 */
    'react/jsx-no-target-blank': 'off',
    /** 告警：console，但是允许 console.error 和 console.warn */
    'no-console': [
      1,
      {
        allow: ['error', 'warn']
      }
    ]
  }
};
