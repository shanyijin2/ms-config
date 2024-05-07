# @msxf/umiconfig
### 使用说明

+ 可能会遇到的问题

##### 安装问题
  如果安装有问题或者安装成功了，但是start的时候项目报错终止运行，请先删除yarn.lock，pnpm.lock等重新安装依赖即可，使用马上源 http://npm.msxf.com/ 或者官方 https://registry.npmjs.org 

##### openAPI
  见config.ts文件，对接weagger3时，如果有多个接口文档，需要自己区分文件夹分别生成，相同文件会覆盖

##### 全局数据
  umi-model，见 models-> case

##### 枚举
  app.ts注入全局，使用自定义hooks--useEnum()获取，也是为了同后端状态保持一致，注意使用后端枚举类返回的类型替换hooks/use-enum/index.ts中的枚举类型，以便使用时获得类型提示

##### request
  根据后端接口修改hooks/request/server/index.tsx中的响应拦截，不同的项目可能返回结果和使用的状态码不尽相同。

   + 如果后端没有接入swagger的项目可以使用如下方式请求接口
  ```
    import request from '@/hooks/request';
    await request.put(url, parpms);
  ```

##### less类型
  如果发现在写了less样式的时候，TS提示没有生效，记得保存一下less文件，或者手动点一下生成的 **.less.d.ts即可
