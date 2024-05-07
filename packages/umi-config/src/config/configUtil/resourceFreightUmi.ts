import type webConfig from '@umijs/bundler-webpack/compiled/webpack-5-chain';
import type { ConfigType } from '../type';

export const IS_PRODUCTION = process.env.NODE_ENV === 'production';

export const resourceFreightFn = (resourceFreight?: ConfigType['resourceFreight']) => {
  let defaultChunks = ['umi'];
  let defaultExternals = {};
  if (IS_PRODUCTION) {
    if (resourceFreight === 'splitChunk') {
      defaultChunks = [
        'reactchunk',
        'lodashchunk',
        'antdchunk',
        'defaultChunk',
        'msxfchunk',
        'vendorsChunk',
        'umi'
      ];
    }

    if (resourceFreight === 'cdn') {
      defaultExternals = {
        react: 'React',
        'react-dom': 'ReactDOM',
        ahooks: 'ahooks',
        moment: 'moment',
        lodash: '_'
      };
    }

    if (resourceFreight === 'cdnAndChunk') {
      defaultChunks = ['antdchunk', 'defaultChunk', 'msxfchunk', 'vendorsChunk', 'umi'];
      defaultExternals = {
        react: 'React',
        'react-dom': 'ReactDOM',
        ahooks: 'ahooks',
        moment: 'moment',
        lodash: '_'
      };
    }
  }

  const resourceFreightChainWebpack = (memo: webConfig) => {
    if (IS_PRODUCTION) {
      if (resourceFreight === 'splitChunk') {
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
      if (resourceFreight === 'cdnAndChunk') {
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
  };

  return {
    externals: defaultExternals,
    chunks: defaultChunks,
    resourceFreightChainWebpack: resourceFreightChainWebpack
  };
};
