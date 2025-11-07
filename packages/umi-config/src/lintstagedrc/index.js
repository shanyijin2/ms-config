module.exports = {
  'src/**/*.ts?(x)': () => `tsc --project tsconfig.json --noEmit`,
  'src/**/*.{css,less}': (files) => `stylelint --fix ${files.join(' ')}`,
  'src/**/*.{ts,tsx,js,jest,jsx}': (files) => `eslint --fix ${files.join(' ')}`,
  'src/**/*.*': (files) => `prettier --ignore-unknown --write ${files.join(' ')}`
};
