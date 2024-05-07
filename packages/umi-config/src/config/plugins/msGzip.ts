import chalk from 'chalk';

import CompressionWebpackPlugin from 'compression-webpack-plugin';

import type { IApi } from 'umi';
const PROD_GZIP_LIST = ['js', 'css', 'html', 'json', 'ico', 'svg'];

export default (api: IApi) => {
  api.describe({
    key: 'msGzip',
    config: {
      schema(joi) {
        return joi.boolean().default(true);
      },
      onChange: api.ConfigChangeType.reload
    },
    enableBy: api.EnableBy.register
  });
  api.chainWebpack((memo, { env }) => {
    // 🟡生产环境配置 gzip加速
    console.log(chalk.gray('info  - msGzip'));

    if (env === 'production') {
      memo.plugin('compression-webpack-plugin').use(
        new CompressionWebpackPlugin({
          algorithm: 'gzip',
          test: new RegExp('\\.(' + PROD_GZIP_LIST.join('|') + ')$'),
          // threshold: 1024, // 大于 1kb 的文件才压缩
          // minRatio: 0.9, // 压缩率低于90%就不会生成压缩文件
          compressionOptions: { level: 9 }, // 压缩比例 1-9
          deleteOriginalAssets: false // 不删除源文件
        })
      );
    }
  });
};
