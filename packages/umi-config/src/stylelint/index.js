module.exports = {
  extends: [require.resolve('@umijs/fabric/dist/stylelint')],
  rules: {
    'color-function-notation': ['legacy'],
    'import-notation': ['string'],
    'alpha-value-notation': ['number'],
    'color-hex-length': [
      'long',
      {
        severity: 'warning'
      }
    ]
  }
};
