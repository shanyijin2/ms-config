import { useMount } from 'ahooks';
import { useOutlet } from 'dumi';
import moment from 'moment';
import 'moment/locale/zh-cn';
import React from 'react';

moment.locale('zh-cn');

function GlobalLayout() {
  const outlet = useOutlet();

  // 设计按钮要跳转新标签页
  // useMount(() => {
  //   setTimeout(() => {
  //     const designLink = document.querySelector(
  //       '.dumi-default-navbar > li:nth-child(1) > a:nth-child(1)'
  //     );
  //     designLink?.addEventListener('click', (event) => {
  //       event.preventDefault();
  //       window.open('/design');
  //     });
  //   }, 500);
  // });

  return <div>{outlet}</div>;
}

export default GlobalLayout;
