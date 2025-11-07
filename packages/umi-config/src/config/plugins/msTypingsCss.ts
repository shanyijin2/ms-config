import type { IApi } from 'umi';

import chalk from 'chalk';

export default (api: IApi) => {
  api.describe({
    key: 'msTypingsCss',
    config: {
      schema(joi) {
        return joi.boolean().default(true);
      },
      onChange: api.ConfigChangeType.reload
    },
    enableBy: api.EnableBy.register
  });
  api.chainWebpack((memo, { env }) => {
    // less类型提示
    console.log(chalk.gray('info  - msTypingsCss'));
    if (env === 'development') {
      memo.module
        .rule('less')
        .oneOf('css-modules')
        .use('typings-for-css-modules-loader')
        .loader('@teamsupercell/typings-for-css-modules-loader')
        .options({
          disableLocalsExport: true
        })
        .before('css-loader')
        .end();
    }
  });
};
