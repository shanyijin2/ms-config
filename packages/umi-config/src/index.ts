// @ts-nocheck
import defineConfig, { defineEnvConfig } from './config';

import msPrettierrc from './prettierrc';

import msEslint from './eslint';

import msStylelint from './stylelint';

import msLintstagedrc from './lintstagedrc';

import msCommitlintrc from './commitlintrc';

import msJest from './jest';

export {
  defineConfig,
  defineEnvConfig,
  msCommitlintrc,
  msEslint,
  msJest,
  msLintstagedrc,
  msPrettierrc,
  msStylelint
};
