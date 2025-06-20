---
title: 测试
toc: content
order: 14
group:
  title: 工具
  order: 1
---

### 前端单元测试工具

- 支持 jest 参数配置
- 支持 单元测试、快照测试
- 内置依赖 jest、@testing-library/react、@testing-library/jest-dom 断言
- 推荐将测试文件和被测模块放在同一级目录，方便查看测试文件以便理解模块的功能

```bash
$ cloud-cli test
info  - generate files
 PASS  src/utils/reverseApiData.test.ts

Test Suites: 1 passed, 1 total
Tests:       1 passed, 1 total
Snapshots:   0 total
Time:        0.894 s, estimated 1 s
Ran all test suites.
```

### 单元测试

```ts
.
└── utils
    ├── reverseApiData.test.tss
    └── reverseApiData.ts

// utils/reverseApiData.ts
export async function reverseApiData(url: string, fetcher = fetch) {}
```

```ts
import { reverseApiData } from './reverseApiData';

// 测试用例名字表明测试的目的
test('reverseApiData use fetcher to request url', async () => {
  // 测试用例以 3A 的结构来写

  // Arrange 准备阶段，准备 mock 函数或者数据
  const fetcher = jest.fn().mockResolvedValue({
    json: () => Promise.resolve()
  });

  // Act 执行被测对象
  await reverseApiData('https://api.end/point', fetcher);

  // Assert 断言测试结果
  expect(fetcher).toBeCalledWith('https://api.end/point');
});
```

### UI 测试

- 使用 jest 的 snapshot

```ts
// /Greet/Greet.test.tsx
import { render } from '@testing-library/react';
import React from 'react';
import Greet from './Greet';

test('renders Greet without name by snapshot', () => {
  const { container } = render(<Greet />);
  expect(container).toMatchSnapshot();
});
```

执行 cloud-cli test 后会在测试用例同级目录会生成 **\_\_snapshots\_\_** 文件夹和用例的 snapshot，请加入到版本管理中。

- 使用 jest 的 inline snapshot

```ts
// /Greet.test.tsx
test('renders Greet without name by inline snapshot', () => {
  const { container } = render(<Greet />);

  expect(container).toMatchInlineSnapshot();
});
```

组件行为判断

```ts
// Greet.test.tsx
test('Greet click', async () => {
  const onClick = jest.fn();
  const { container } = render(<Greet onClick={onClick} />);

  const greetDom = screen.getByText('Anonymous');
  await fireEvent.click(screen.getByText(/hello/i));

  expect(onClick).toBeCalledTimes(1);
});
```

更多 <a href="https://github.com/testing-library/jest-dom" target="_blank">断言 API</a>
