import chalk from 'chalk';
import type { IApi } from 'umi';

export default (api: IApi) => {
  api.describe({
    key: 'resourceFreight',
    config: {
      schema(joi) {
        return joi.string();
      },
      onChange: api.ConfigChangeType.reload
    },
    enableBy: api.EnableBy.config
  });
  api.modifyDefaultConfig((memo) => {
    console.log(chalk.gray('info  - msResourceFreight'));
    if (process.env.NODE_ENV === 'production') {
      if (api.userConfig.resourceFreight === 'cdn') {
        memo.externals = api.userConfig.externals || {
          react: 'React',
          'react-dom': 'ReactDOM',
          ahooks: 'ahooks',
          axios: 'axios',
          dayjs: 'dayjs',
          moment: 'moment',
          lodash: '_'
        };
      }

      /* TODO: 后续可能新增的其他处理 */
    }
    return memo;
  });
  api.chainWebpack((memo, { env }) => {
    if (env === 'production') {
      if (api.userConfig.resourceFreight === 'splitChunk') {
        memo.merge({
          optimization: {
            minimize: true,
            splitChunks: {
              minSize: 20000,
              minChunks: 1,
              automaticNameDelimiter: '.',
              maxInitialRequests: 30,
              chunks: 'all',
              cacheGroups: {
                react: {
                  name: 'reactchunk',
                  test: /[\\/]node_modules[\\/](react|react-dom|react-dom-router)/,
                  chunks: 'all',
                  priority: 2
                },
                lodash: {
                  name: 'lodashchunk',
                  test: /[\\/]node_modules[\\/](lodash|lodash-es)/,
                  chunks: 'all',
                  priority: 5
                },
                antd: {
                  name: 'antdchunk',
                  test: /[\\/]node_modules[\\/](@ant-design|antd|antd-mobile)[\\/]/,
                  chunks: 'all',
                  priority: 10
                },
                msxf: {
                  name: 'msxfchunk',
                  test: /[\\/]node_modules[\\/](@msxf)[\\/]/,
                  chunks: 'all',
                  priority: 12
                },
                src: {
                  test: /src/,
                  name: 'defaultChunk',
                  chunks: 'all',
                  enforce: true
                },
                // sourceMap之后 umi 不是最后一个 script 文件 从而导致 entry 入口可能找不到
                vendors: {
                  name: 'vendorsChunk',
                  test: /[\\/]node_modules[\\/]/,
                  chunks: 'async',
                  priority: -10
                },
                default: {
                  minChunks: 2,
                  priority: -20,
                  // true 创建新块， false 重用文件
                  reuseExistingChunk: true
                }
              }
            }
          }
        });
      }
    }
  });
};
