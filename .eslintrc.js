module.exports = {
  extends: [require.resolve('@umijs/fabric/dist/eslint')],
  rules: {
    eqeqeq: 2,
    /* 警告：出现对函数参数的修改或重新赋值 */
    'no-param-reassign': 1,
    /* 警告：变量声明覆盖行为 */
    '@typescript-eslint/no-shadow': 1,
    /** Function */
    '@typescript-eslint/ban-types': 0,
    /* 禁用三元嵌套 */
    'no-nested-ternary': 2
  }
};
