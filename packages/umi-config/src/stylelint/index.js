module.exports = {
  extends: [require.resolve('@umijs/fabric/dist/stylelint')],
  rules: {
    // 颜色函数透明度仅可使用数字，如：rgba(157, 165, 183, 0.8)
    'color-function-notation': ['legacy'],
    // @import './styles/common.less'
    'import-notation': ['string'],
    // 使用小数，如：opacity: 0.5;
    'alpha-value-notation': ['number'],
    // 允许使用less函数
    'function-no-unknown': [null],
    // 允许属性使用浏览器前缀。
    'property-no-vendor-prefix': [null],
    // 媒体查询使用 @media screen and (max-width: 1280px) {}
    'media-feature-range-notation': ['prefix'],
    // 颜色使用long类型 如：color: #555555
    'color-hex-length': [
      'long',
      {
        severity: 'warning'
      }
    ]
  }
};
