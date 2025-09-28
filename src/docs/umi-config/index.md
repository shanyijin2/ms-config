---
order: 1
---

# API

经过长期的业务积累，我们默认集成了一个高效的最佳实践方案体系，旨在满足广泛的应用开发需求。同时，我们重视灵活性，提供了定制化配置选项，帮助特定应用实现独特需求的精准处理，确保无论是通用还是个性化的项目都能达到最佳状态。

## modifyVars

通过 `lessLoader` 来注册应用的 `less`变量。

项目基础变量，可以

- 修改 antd 样式文件的 prefixCls、
- 重置 antd 默认样式，如主题颜色、文字大小
- 定义项目中少量重要的项目级容器样式

```ts
// config/config.ts
const config = defineConfig({
  modifyVars: {
    '@ant-prefix': PROJECT_CONFIG.NAME + '-ant', // ant前缀 样式隔离
    /* 自定义less变量 */
    '@define-prefix': PROJECT_CONFIG.NAME,
    '@prefix': PROJECT_CONFIG.NAME
  }
});
```

## lessVariable

- 类型：boolean | string
- 默认值：false
  - 设置为 true，则默认引入 **src/styles/vars.less** 作为全局样式变量声明文件
  - 设置为 字符串，则指定引入路径，如 "@import "~@/styles/myVars.less";"

全局样式变量声明文件，在该文件定义的样式可以在任何一个.less 中消费使用

```css
// vars.less 定义颜色变量
@primaryColor: rgb(86, 173, 255);

// 然后可以在任意 .less 文件消费变量
.desc {
  color: @primaryColor;
}
```

## msCompression

- 类型：'gzip' | 'brotli' | undefined
- 默认值：gzip

默认开启静态 `gzip` 加速，支持**静态压缩**文件：['js', 'css', 'html', 'json', 'ico', 'svg']，在部署前完成压缩操作，所以响应速度相比动态压缩更快，减少了服务器 CPU 的负担

```bash
.
├── dist
│ ├── 0f0d576ac2230bdd07ba5f8db357046a.svg
│ ├── 0f0d576ac2230bdd07ba5f8db357046a.svg.gz
│ ├── p__log__index.b06cf6f5.async.js
│ ├── p__log__index.b06cf6f5.async.js.gz
│ ├── p__log__index.b06cf6f5.async.map
│ ...
└── ...
```

按需开启压缩率更高的 `brotli`（网站需要 **HTTPS** 协议支持），`brotli`也会采用`gzip`进行兜底，如果对性能有更高的要求可以选择这种压缩方式

```bash
.
├── dist
│ ├── 0f0d576ac2230bdd07ba5f8db357046a.svg
│ ├── 0f0d576ac2230bdd07ba5f8db357046a.svg.br
│ ├── p__log__index.b06cf6f5.async.js
│ ├── p__log__index.b06cf6f5.async.js.br
│ ├── p__log__index.b06cf6f5.async.map
│ ...
└── ...
```

## msTypingsCss

- 类型：boolean
- 默认值：true

自动启用静态 Less 文件生成。此设置下，若开发者在 TSX 代码中误用未声明或命名错误的 Less 变量，TypeScript 将立即发出错误提示，确保样式引用的准确性。

## resourceFreight

- 类型：'splitChunk' | 'cdn' | 'cdnAndChunk' | undefined;
- 默认值：undefined

1. 默认使用 umi4 自带 codeSplitting 分包策略，编译性能良好，适度优化加载时间

2. `splitChunk` 模式，针对核心依赖如

   - react | react-dom | react-dom-router
   - lodash | lodash-
   - @ant-design/icons
   - antd
   - ahooks
   - @msxf 等

   进行手动拆分，实现按需加载。请注意，这一策略虽提升了应用加载效率，但会使得构建时间延长约 30 秒左右，确保了更优的运行时性能。

3. `cnd` 模式专为微前端架构设计，构建时智能剔除重复依赖，

   - react | react-dom | react-dom-router
   - lodash | lodash-
   - @ant-design/icons
   - ahooks

   这些共享资源将在主应用中挂载至全局 window 对象，确保各微应用无缝接入并复用统一资源，提升加载速度与运行效率，实现轻量化部署。

4. `cdnAndChunk` 微前端场景进一步资源优化策略

## msGenerateService

- 类型：GenerateServiceProps[];
- 默认值：[]

适用于接口稳定的服务器端项目，尤其在 DTO 文档注释详尽的情况下。支持对接远程 OpenAPI 规范文档，也允许利用本地 openApi.json 文件来生成服务端接口代码及配套的 typings.d.ts 类型定义文件。前端开发可以快速获取结构化的服务接口与精确的类型提示，提升开发效率。

```ts
msGenerateService: [
  {
    // 生成文件名
    projectName: 'serviceSwagger',
    namespace: 'LCAPI',
    // 文件生成的位置
    serversPath: './src',
    // 生成的文件中所使用的的请求
    requestLibPath: "import request from '@/utils/request/swRequest'",
    // 支持openApi文档地址(如 swagger地址、smart-doc地址)
    schemaPath: 'https://petstore.swagger.io/v2/swagger.json'
  },
  {
    projectName: 'serviceSmart',
    namespace: 'SMART_API',
    serversPath: './src',
    requestLibPath: "import request from '@/utils/request/swRequest'",
    // openApi文档地址(smart文件相对目录)
    schemaPath: path.resolve('./config/openapi.json')
  }
];
```

## devtool

- 类型：Webpack['devtool'];
- 默认值：null

umiconfig 内部设置 sourcemap 生成方式，默认在生产环境 build 时下自动生成一份 `source-map` , dev 时则默认 cheap-module-source-map

## extraBabelPlugins

- 类型：string[];
- 默认值：[]

本地子项目在主项目下进行 qinakun 环境联调时，需要移除`按需加载`插件

```ts
extraBabelPlugins: ['babel-plugin-dynamic-import-node'];
```

## inlineLimit

- 类型：number;
- 默认值：10000 （10kb）

配置图片文件是否走 base64 编译的阈值

## define

- 类型：Record<'process.env.MSCLOUD_ENV' | string, string>;
- 默认值：{}

内置环境变量 process.env.MSCLOUD_ENV 提供项目开发时进行快速登录，配合`@msxf/antd-ms` 中的请求`DefineRequest | MsRequest` 使用

```ts
// tsconfig.sit.ts
import { defineEnvConfig } from '@msxf/umiconfig';

export default defineEnvConfig({
  proxy: {},
  define: {
    'process.env.MSCLOUD_ENV': 'sit'
  }
});

// utils/request/index.ts
import { DefineRequest } from '@msxf/antd-ms';

const request = new DefineRequest({
  envsToLoginAddress: {
    sit: 'http://mscloud-sit.msxf.msxfyun.test/'
  }
});

export default request;
```

通过预先配置环境变量与对应的登录地址，我们为项目开发流程引入了智能化的环境切换机制，确保在多环境快速切换或遭遇接口 401 未经授权时，能够自动化引导至正确的登录页面，实现无缝且高效的登录体验，提升开发调试的便捷性与效率。
