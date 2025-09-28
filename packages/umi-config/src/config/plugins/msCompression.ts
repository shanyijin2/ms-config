import chalk from 'chalk';

import CompressionWebpackPlugin from 'compression-webpack-plugin';

import type { IApi } from 'umi';
const PROD_GZIP_LIST = ['js', 'css', 'html', 'json', 'ico', 'svg'];

export default (api: IApi) => {
  api.describe({
    key: 'msCompression',
    config: {
      default: 'gzip',
      schema(joi) {
        return joi.string().default('gzip');
      },
      onChange: api.ConfigChangeType.reload
    },
    enableBy: api.EnableBy.register
  });
  api.chainWebpack((memo, { env }) => {
    // 🟡生产环境默认配置加速方式
    console.log(chalk.gray('info  - msCompression'));

    if (env === 'production') {
      // 最为通用的加速方式 -- gzip
      if (api.userConfig.msCompression === 'gzip') {
        memo.plugin('compression-webpack-plugin').use(
          new CompressionWebpackPlugin({
            algorithm: 'gzip',
            test: new RegExp('\\.(' + PROD_GZIP_LIST.join('|') + ')$'),
            threshold: 10240, // 大于 10kb 的文件才压缩
            minRatio: 0.8, // 压缩率低于90%就不会生成压缩文件
            compressionOptions: { level: 9 }, // 压缩比例 1-9
            deleteOriginalAssets: false // 不删除源文件
          })
        );
      }
      // 当前压缩效率更高的模式 -- brotli
      if (api.userConfig.msCompression === 'brotli') {
        // Gzip 配置
        memo.plugin('compression-gzip').use(CompressionWebpackPlugin, [
          {
            algorithm: 'gzip',
            test: new RegExp('\\.(' + PROD_GZIP_LIST.join('|') + ')$'),
            threshold: 10240, // 大于 10kb 的文件才压缩
            minRatio: 0.8, // 压缩率低于90%就不会生成压缩文件
            compressionOptions: { level: 9 }, // 压缩比例 1-9
            deleteOriginalAssets: false // 不删除源文件
          }
        ]);
        // Brotli 配置
        memo.plugin('compression-brotli').use(CompressionWebpackPlugin, [
          {
            algorithm: 'brotliCompress',
            test: new RegExp('\\.(' + PROD_GZIP_LIST.join('|') + ')$'),
            compressionOptions: { level: 9 }, // 压缩比例 1-9
            threshold: 10240, // 大于 10kb 的文件才压缩
            minRatio: 0.8, // 压缩率低于90%就不会生成压缩文件
            deleteOriginalAssets: false // 不删除源文件
          }
        ]);
      }
    }
  });
};
