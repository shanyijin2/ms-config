module.exports = {
  '**/*.ts?(x)': () => 'tsc -p tsconfig.json --noEmit',
  '**/*.{css,less}': ['stylelint --fix'],
  '**/*.{ts,tsx,js,jest,jsx}': ['eslint --fix'],
  '**/*.*': ['prettier --ignore-unknown --write']
};
