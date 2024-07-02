---
order: 3
---

# 依赖

## 基础依赖

ms-config 提供一份基础依赖清单满足最基本的开发需求。所有组件均锁定至经过生产环境长期验证的稳定版本，确保了项目的可靠性与一致性，可放心使用

```json
  "dependencies": {
    "@msxf/ms-cli": "^1.0.16",
    "@types/node": "18.11.9",
    "@types/lodash-es": "4.17.6",
    "@types/webpack-env": "1.18.0",
    "@umijs/openapi": "1.9.2",
    "@umijs/plugins": "4.1.8",
    "@ant-design/icons": "^5.0.0",
    "@ahooksjs/use-url-state": "3.5.1",
    "ahooks": "3.7.2",
    "antd": "4.25.1",
    "axios": "1.2.0",
    "classnames": "2.3.2",
    "cross-env": "7.0.3",
    "dayjs": "1.11.10",
    "husky": "8.0.1",
    "js-md5": "0.7.3",
    "lint-staged": "10.0.7",
    "lodash-es": "4.17.21",
    "path-to-regexp": "6.2.1",
    "query-string": "6.14.1",
    "typescript": "5.3.3",
    "umi": "4.1.8"
  },

```

## 业务依赖

额外的业务开发依赖需要自行确认版本健壮性，尽量避免因版本带来生产问题需要额外安装业务依赖时，如果不是以下列举 npm 及其版本请在小组内评审通过后再安装。

- 部分常用 npm 及其推荐版本，可放心使用

| 作用 | npm | 版本 | - |
| --- | --- | --- | --- |
| json 展示 | <a href="https://www.npmjs.com/package/json-formatter-js" target="_blank">json-formatter-js</a> | `2.3.4` | - |
| 富文本编辑器 | <a href="https://www.wangeditor.com/" target="_blank">@wangeditor/editor</a> <br><a href="https://www.wangeditor.com/v5/for-frame.html#demo-2" target="_blank">@wangeditor/editor-for-react</a> | `5.1.23` <br> `1.0.6` | - |
| 终端编辑器 | <a href="https://xtermjs.org/" target="_blank">xterm</a> <br><a href="https://xtermjs.org/" target="_blank">xterm-addon-fit</a> | `5.1.0` <br> `0.7.0` | - |
| 图表 | <a href="https://echarts.apache.org/zh/index.html" target="_blank">echarts</a> <br> <a href="https://charts.ant.design/s" target="_blank">@ant-design/charts</a> <br> <a href="https://g2.antv.antgroup.com/" target="_blank">@antv/g2</a> <br> <a href="https://g6.antv.antgroup.com/" target="_blank">@antv/g6</a> | `5.4.1` <br> `1.4.2` <br> `4.2.10` <br> `4.8.14` | - |
| 表格 | <a href="https://www.npmjs.com/package/xlsx" target="_blank">xlsx</a> <br> <a href="https://www.npmjs.com/package/xlsx-style" target="_blank">xlsx-style</a> | `0.18.5` <br> `0.8.13` | - |
