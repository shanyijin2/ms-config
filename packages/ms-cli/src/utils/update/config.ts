const configFiles = [
  '.husky',
  '.npmrc',
  '.eslintignore',
  '.eslintrc.js',
  '.prettierignore',
  '.prettierrc.js',
  '.stylelintrc.js',
  '.lintstagedrc.js',
  '.editorconfig',
  '.gitignore',
  '.gitattributes',
  'jest.config.ts',
  'tsconfig.json',
  'typings.d.ts'
];

const filesToClean = ['.npmrc', '.yarnrc', 'yarn.lock'];

export { configFiles, filesToClean };
