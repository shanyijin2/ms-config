---
title: 业务编码规约
order: 1
toc: content
group:
  title: 工程规约
  order: 2
---

# 业务编码规约

「业务编码规约」是团体云项目约定的一些代码编写风格

## 1 关于[useRequest](https://ahooks.js.org/zh-CN/hooks/use-request/index)

解决业务代码中频繁使用setstate处理响应数据和loading的需求，该Hooks提供的轮询，防抖，节流，屏幕聚焦重新请求，依赖刷新等其他扩展功能也是业务中经常使用的

useRequest作为一个hooks，规约中不会对它做详尽描述，仅提供一些业务场景示例，旨在规范业务中的请求方法不至于五花八门，其他的api可以参考官方文档

### 1.1 基本使用

- 场景：适用于80%业务需求

```
const {
  data = {}, // 设置默认值
  error, // 异常结果
  loading,
  run
} = useRequest(
  async (params = {}) => {
    // 在这里进行业务处理
    const res = await getList(params);
    const res2 = await getList(res?.id);

    // 仅返回res2
    return res2;

    // 返回多个请求数据
    return {
      res1,
      res2
    }
  },
  {
    onError(error) {
      // 必要的时候在这儿处理错误信息
    },
    // useRequest 会在初始化和 userId 变化时，触发函数执行
    // 监听可以不必通过useEffect实现
    refreshDeps: [testId],
  }
);
```

### 1.2 获取数据

#### 1.2.1 自动请求

- 场景：详情页面、获取枚举之类的静态数据

```
const { data, loading } = useRequest(getList);
```

#### 1.2.2 手动请求

- 场景：增删改查

```
const { data, loading,run } = useRequest(update,{  manual: true });
```

#### 1.2.3 自动请求&&手动请求

- 场景：含有编辑功能的详情类页面

```
// 同步调用
const { data, loading, run } = useRequest(update, {
  onError(error) {}
});
run(params);


//异步调用 返回promise对象，可以使用then/catch
const { data, loading ,runAsync} = useRequest(update);
runAsync(params)
  .catch((error) => {});
```

:::warning业务场景过于复杂的时候，可以考虑放弃使用useRequest从而自行处理各种请求，不过请在放弃之前思考一下是用法不对还是使用useRequest确实不满足需求又或是带来了更大的负担 :::

## 2 关于全局样式

项目采用的微应用框架是qiankun，而乾坤的proxySand沙箱机制存在父子应用样式污染问题

- qiankun自有解决方案 sandbox : { experimentalStyleIsolation: true }尚处于实验性阶段

为此，我们规定：

### 2.1、自定义全局样式

- 子应用样式应该在自己内部生效

在 `config/config` 配置文件中新增 `less` 变量，

```
  import { PROJECT_CONFIG } from '../src/constants/config';

  defineConfig({
    mountElementId: PROJECT_CONFIG.NAME,
    theme: {
      '@define-prefix': PROJECT_CONFIG.NAME
    },
  })
```

然后在 `global.less` 全局样式文件中使用变量

```
// 样式在mountElementId节点下生效
#@{define-prefix} {
  @import './styles/common.less';
}
```

### 2.2、组件库样式隔离

- [组件库样式隔离](https://qiankun.umijs.org/zh/faq#%E5%A6%82%E4%BD%95%E7%A1%AE%E4%BF%9D%E4%B8%BB%E5%BA%94%E7%94%A8%E8%B7%9F%E5%BE%AE%E5%BA%94%E7%94%A8%E4%B9%8B%E9%97%B4%E7%9A%84%E6%A0%B7%E5%BC%8F%E9%9A%94%E7%A6%BB)

在 `config/config` 配置文件中修改antd 变量前缀，

```
defineConfig({
  lessLoader: {
    javascriptEnabled: true,
    modifyVars: {
      '@ant-prefix': PROJECT_CONFIG.NAME + '-ant' // ant前缀 样式隔离
    }
  },
})
```

在 `app.tsx` 中 配置 `antd` [ConfigProvider](https://4x.ant.design/components/config-provider-cn)

```
import { ConfigProvider } from 'antd';
import { PROJECT_CONFIG } from '../src/constants/config';

export function rootContainer(container: React.ReactNode) {
  ConfigProvider.config({
    prefixCls: PROJECT_CONFIG.NAME + '-ant'
  });
  return (
    <ConfigProvider prefixCls={PROJECT_CONFIG.NAME + '-ant'}>
      {container}
    </ConfigProvider>
  );
}
```

## 3、关于项目依赖

相似的业务场景或许可以采用不同的 **npm** 插件来实现，但是由此带来的 UI 不统一、使用方式不一致等问题会极大地增加后续维护成本

为此，我们规定：

项目依赖分为 **基础依赖** 和 **业务依赖**

### 3.1、**基础依赖**，是所有项目默认安装的依赖

- 配置于 `@msxf/umiconfig`，为了将版本问题降到最小，避免产品发布时因新版本导致出现诸多问题，我们选取了部分必要的、常用的npm包，并锁定版本

```
  "@ant-design/icons": "4.8.0",
  "@sentry/react": "7.43.0",
  "@sentry/tracing": "7.43.0",
  "@teamsupercell/typings-for-css-modules-loader": "2.5.1",
  "@types/lodash-es": "4.17.6",
  "@types/node": "18.11.9",
  "@types/react": "17.0.2",
  "@types/react-dom": "17.0.2",
  "@types/webpack-env": "1.18.0",
  "@umijs/fabric": "3.0.0",
  "@umijs/plugin-openapi": "1.3.3",
  "@umijs/plugin-qiankun": "2.40.0",
  "@umijs/preset-react": "2.1.6",
  "@umijs/yorkie": "2.0.5",
  "ahooks": "3.7.1",
  "antd": "4.24.7",
  "antd-dayjs-webpack-plugin": "1.0.6",
  "eslint-webpack-plugin": "3.1.0",
  "axios": "1.2.0",
  "classnames": "2.3.2",
  "cross-env": "7.0.3",
  "dayjs": "1.11.4",
  "dva": "2.6.0-beta.22",
  "dva-model-extend": "0.1.2",
  "dva-model-persist": "1.0.0",
  "husky": "8.0.1",
  "immutability-helper": "3.1.1",
  "js-cookie": "2.2.1",
  "js-md5": "0.7.3",
  "lint-staged": "10.0.7",
  "lodash-es": "4.17.21",
  "path-to-regexp": "6.2.1",
  "react": "18.0.0",
  "react-dnd": "16.0.1",
  "react-dnd-html5-backend": "16.0.1",
  "react-dom": "18.0.0",
  "react-keep-alive": "2.5.2",
  "svg-sprite-loader": "6.0.11",
  "svgo": "2.8.0",
  "svgo-loader": "3.0.1",
  "typescript": "4.9.4",
  "umi": "3.5.36"
```

### 3.2 业务依赖

需要额外安装业务依赖时，如果不是以下列举 npm 及其版本请在小组内评审通过后再安装。

- 部分常用 npm 及其推荐版本，可放心使用

| 作用 | npm | 版本 | - |
| --- | --- | --- | --- |
| json展示 | <a href="https://www.npmjs.com/package/json-formatter-js" target="_blank">json-formatter-js</a> | `2.3.4` | - |
| 富文本编辑器 | <a href="https://www.wangeditor.com/" target="_blank">@wangeditor/editor</a> <br><a href="https://www.wangeditor.com/v5/for-frame.html#demo-2" target="_blank">@wangeditor/editor-for-react</a> | `5.1.23` <br> `1.0.6` | - |
| 终端编辑器 | <a href="https://xtermjs.org/" target="_blank">xterm</a> <br><a href="https://xtermjs.org/" target="_blank">xterm-addon-fit</a> | `5.1.0` <br> `0.7.0` | - |
| 代码编辑器 | <a href="https://novaalone.github.io/monaco-editor-doc-zh/guide/functions.html#create" target="_blank">@monaco-editor/react</a> | `4.5.1` | - |
| 图表 | <a href="https://echarts.apache.org/zh/index.html" target="_blank">echarts</a> <br> <a href="https://charts.ant.design/s" target="_blank">@ant-design/charts</a> <br> <a href="https://g2.antv.antgroup.com/" target="_blank">@antv/g2</a> <br> <a href="https://g6.antv.antgroup.com/" target="_blank">@antv/g6</a> | `5.4.1` <br> `1.4.2` <br> `4.2.10` <br> `4.8.14` | - |
| 表格 | <a href="https://www.npmjs.com/package/xlsx" target="_blank">xlsx</a> <br> <a href="https://www.npmjs.com/package/xlsx-style" target="_blank">xlsx-style</a> | `0.18.5` <br> `0.8.13` | - |
