import type { MsGenerateServicePropsType } from './plugins/msGenerateService';
// @ts-ignore
import type { IConfigFromPlugins } from '@@/core/pluginConfig';
import type { IConfig } from '@umijs/preset-umi';

export type umiConfigType = IConfig & IConfigFromPlugins;

export type ConfigType = umiConfigType & {
  /**
   * 引入 less 变量
   * @example
   * true
   * 设置为 true，则默认引入 src/styles/vars.less
   * 设置为 字符串，则指定引入路径，如 "@import "~@/styles/vars.less";"
   */
  lessVariable?: boolean | string;
  define?: {
    'process.env.MSCLOUD_ENV'?: string;
  };
  /**
   * less 变量
   *  @example
   * {
      '@ant-prefix': PROJECT_CONFIG.NAME + '-ant', // ant前缀 样式隔离,
      '@define-prefix': PROJECT_CONFIG.NAME,
      '@prefix': PROJECT_CONFIG.NAME
    }
   */
  modifyVars?: Record<string, string>;
  /**
   * @param 默认使用 umi4 自带codeSplitting分包策略，编译性能良好，适度优化加载时间
   * @param cnd模式 生产环境子应用直接享用主应用资源(需要主应用额外引入静态资源，有效减少子应用加载、切换时间)
   * @param splitChunk模式 生产环境分包策略，相较 cnd 模式加载时间会慢一点，但是不依赖主应用，该模式下编译时间会大大增加（+40s）
   * @param cdnAndChunk模式 在 cnd 基础上进行进一步分包，子应用切换会有一点点加速，但是同样会大大增加编译时间（+30s左右），编译构建性能变慢
   */
  resourceFreight?: 'splitChunk' | 'cdn' | 'cdnAndChunk';
  /**
   * openApi自动生成文件
   * @example
   * [
      {
        // 生成文件名
        projectName: 'serviceSwagger',
        namespace: 'LCAPI',
        // 文件生成的位置
        serversPath: './src',
        // 生成的文件中所使用的的请求
        requestLibPath: "import request from '@/hooks/request/swRequest'",
        // openApi文档地址(swagger地址)
        schemaPath: 'https://petstore.swagger.io/v2/swagger.json'
      },
      {
        projectName: 'serviceSmart',
        namespace: 'SMART_API',
        serversPath: './src',
        requestLibPath: "import request from '@/hooks/request/swRequest'",
        // openApi文档地址(smart文件相对目录)
        schemaPath: path.resolve('./config/openapi.json')
      }
    ]
   */
  msGenerateService?: MsGenerateServicePropsType[];
  msTypingsCss?: boolean;
  /**
   * 压缩方式
   * @default gzip
   * @param gzip 比较通用的压缩方式
   * @param brotli brotli 压缩方式，比 gzip 更适合静态资源
   */
  msCompression?: 'gzip' | 'brotli';
};
