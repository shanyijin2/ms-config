import { defineConfig as umiConfig } from 'umi';
import { IS_PRODUCTION, removeProps } from './configUtil';
import type { ConfigType, umiConfigType } from './type';

const defineConfig = (config: ConfigType): umiConfigType => {
  const {
    chainWebpack: entryChainWebpack,
    plugins = [],
    theme: entryTheme,
    modifyVars,
    routes: entryRoutes,
    lessVariable,
    ...otherConfig
  } = config;

  const entryPlugins: string[] = plugins instanceof Array ? ([...plugins] as string[]) : [];

  // 项目基础 less变量
  const entryModifyVars: Record<string, string> = {
    // 默认字体：12px
    '@font-size-base': '12px',
    ...modifyVars
  };

  // less变量修改
  if (lessVariable && typeof lessVariable === 'boolean') {
    entryModifyVars.hack = 'true; @import "~@/styles/vars.less";';
  } else if (typeof lessVariable === 'string') {
    entryModifyVars.hack = `true; ${lessVariable}`;
  }

  const result: ConfigType = {
    model: {},
    access: {},
    initialState: {},
    // 修复 esbuild 压缩器自动引入的全局变量导致的命名冲突问题。
    esbuildMinifyIIFE: true,
    // 编译文件带hash
    hash: true,
    // 热更新
    fastRefresh: true,
    // 可以提前在页面组件尚未加载好的时候提前进行数据的加载，避免瀑布流请求的问题
    clientLoader: {},
    // react-helmet-async 的集成,设置 false 减少构建尺寸
    helmet: false,
    // 关闭默认布局
    conventionLayout: false,
    // 代码分割方式
    codeSplitting: {
      jsStrategy: 'granularChunks'
    },
    // 开启 TypeScript 的类型检查
    forkTSChecker: IS_PRODUCTION ? false : {},
    // 默认关闭按需开启，项目中会带来很多不确定性
    mfsu: {},
    devtool: IS_PRODUCTION ? 'source-map' : 'cheap-module-source-map',
    // 忽略 moment 的 locale 文件
    ignoreMomentLocale: true,
    // 配置图片文件是否走 base64 编译的阈值
    inlineLimit: 10000,
    // 配置构建时压缩 JavaScript 的工具, 可选值 esbuild, terser, swc, uglifyJs, none
    jsMinifier: 'esbuild',
    jsMinifierOptions: {
      minifyWhitespace: true,
      minifyIdentifiers: true,
      minifySyntax: true
    },
    // 依赖保留项
    phantomDependency: false,
    theme: {
      '@font-size-base': '12px',
      ...entryTheme
    },
    lessLoader: {
      javascriptEnabled: true,
      modifyVars: entryModifyVars
    },
    history: {
      type: 'browser'
    },
    msVerifyCommit: {
      scope: [
        'feat',
        'fix',
        'chore',
        'types',
        'style',
        'merge',
        'build',
        'test',
        'revert',
        'refactor'
      ],
      allowEmoji: true
    },
    msCompression: 'gzip',
    locale: {
      default: 'zh-CN',
      antd: true,
      baseNavigator: true
    },
    routes: removeProps(entryRoutes),
    plugins: [
      '@umijs/plugins/dist/qiankun',
      '@umijs/plugins/dist/moment2dayjs',
      '@umijs/plugins/dist/initial-state',
      '@umijs/plugins/dist/locale',
      '@umijs/plugins/dist/model',
      '@umijs/plugins/dist/access',
      require.resolve('./plugins/msVerifyCommit'),
      require.resolve('./plugins/msCompression'),
      require.resolve('./plugins/msDevTool'),
      require.resolve('./plugins/msTypingsCss'),
      require.resolve('./plugins/msGenerateService'),
      require.resolve('./plugins/msResourceFreight'),
      ...entryPlugins
    ],
    ...otherConfig,
    // @ts-ignore
    chainWebpack(memo, args) {
      if (entryChainWebpack) {
        entryChainWebpack(memo, args);
      }
    }
  };
  // @ts-ignore
  return umiConfig(result);
};

export const defineEnvConfig = (config: ConfigType): ConfigType => {
  // @ts-ignore
  return umiConfig(config);
};

export default defineConfig;
