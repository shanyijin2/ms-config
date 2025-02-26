module.exports = {
  '**/*.ts?(x)': (files) => `tsc -p tsconfig.json --noEmit --file ${files.join(' --file ')}`,
  'src/**/*.{css,less}': (files) => `stylelint --fix ${files.join(' ')}`,
  'src/**/*.{ts,tsx,js,jest,jsx}': (files) => `eslint --fix ${files.join(' ')}`,
  'src/**/*.*': (files) => `prettier --ignore-unknown --write ${files.join(' ')}`
};
