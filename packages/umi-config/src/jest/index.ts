import { configUmiAlias, createConfig } from 'umi/test';

/**
 * 生成 jest 配置
 * @param config 传入要修改的 jest 配置
 * @returns
 */
export const createJestConfig: typeof configUmiAlias = async (config) => {
  // umi 生成器生成 jest 配置
  const jestConfig = createConfig({
    target: 'browser',
    jsTransformer: 'esbuild',
    jsTransformerOpts: { jsx: 'automatic' }
  });
  // 马上云业务 jest 配置
  const msJestConfig = await configUmiAlias({
    ...jestConfig,
    moduleNameMapper: {
      '^.+\\.(css|less|sass|scss|stylus)$': 'identity-obj-proxy',
      '^.*(iconfont.*).js$': 'identity-obj-proxy',
      '\\.(png|jpg|jpeg|gif)$': 'identity-obj-proxy',
      '^.*.svg$': 'identity-obj-proxy'
    },
    // setup 文件位置
    setupFilesAfterEnv: [
      '<rootDir>/node_modules/@msxf/umiconfig/lib/jest/jest-setup',
      'jest-localstorage-mock'
    ],
    // 忽略测试范围
    testPathIgnorePatterns: [
      '/node_modules/',
      '<rootDir>/apps/',
      '<rootDir>/packages/',
      '<rootDir>/coverage/',
      '<rootDir>/msCheck/',
      '<rootDir>/config/',
      '<rootDir>/mock/',
      '<rootDir>/src/assets/',
      '<rootDir>/src/.umi/',
      '<rootDir>/src/.umi-production/',
      '<rootDir>/src/.umi-test/',
      '<rootDir>/.umirc.test.ts'
    ],
    // es-module 包需要经过 babel 转换，比如 lodash-es
    // transformIgnorePatterns: ['/node_modules/(?!(@msxf|lodash-es|react-dnd|dnd-core|@react-dnd))'],
    // 覆盖率范围
    collectCoverageFrom: [
      // 公共组件
      'src/components/**/*.{ts,js,tsx,jsx}',
      // 公共工具函数
      'src/utils/**/*.{ts,js,tsx,jsx}',
      // 公共hooks
      'src/hooks/**/*.{ts,js,tsx,jsx}',
      // 业务工具函数
      '**/utils/**/*.js',
      // 不包含umi相关缓存文件
      '!src/.umi/**',
      '!src/.umi-test/**',
      '!src/.umi-production/**',
      // 不包含类型文件
      '!src/**/type.ts',
      '!src/**/types.ts',
      '!src/**/*.d.ts',
      // 不包含特殊的文件
      '!src/utils/request/**/*.{ts,js,tsx,jsx}',
      '!src/utils/dayjs',
      '!src/components/Exception/**/*.{ts,js,tsx,jsx}',
      '!src/components/PageLoading/**/*.{ts,js,tsx,jsx}'
    ],
    coverageDirectory: 'coverage',
    // 美化测试覆盖率报告
    reporters: [
      'default',
      [
        'jest-html-reporters',
        {
          publicPath: './msCheck/coverage',
          filename: 'report.html'
        }
      ]
    ]
  });

  // 最终生成配置
  return await configUmiAlias({
    ...msJestConfig,
    ...config
  });
};
