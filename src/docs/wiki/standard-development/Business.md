---
title: 业务编码规约
order: 1
toc: content
group:
  title: 工程规约
  order: 2
---

# 业务编码规约

「业务编码规约」React 前端团体项目约定的一些代码编写风格

## 1 关于[useRequest](https://ahooks.js.org/zh-CN/hooks/use-request/index)

解决业务代码中频繁使用 setstate 处理响应数据和 loading 的需求，该 Hooks 提供的轮询，防抖，节流，屏幕聚焦重新请求，依赖刷新等其他扩展功能也是业务中经常使用的

useRequest 作为一个 hooks，规约中不会对它做详尽描述，仅提供一些业务场景示例，旨在规范业务中的请求方法不至于五花八门，其他的 api 可以参考官方文档

### 1.1 基本使用

- 场景：适用于 80%业务需求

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

## 2 关于全局样式

项目采用的微应用框架是 qiankun，而 qiankun 的 proxySand 沙箱机制存在父子应用样式污染问题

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
