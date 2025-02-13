module.exports = {
  '**/*.ts?(x)': () => 'tsc -p tsconfig.json --noEmit',
  'src/**/*.{css,less}': ['stylelint --fix'],
  'src/**/*.{ts,tsx,js,jest,jsx}': ['eslint --fix'],
  'src/**/*.*': ['prettier --ignore-unknown --write']
};
