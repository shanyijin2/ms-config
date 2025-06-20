import { defineConfig } from 'dumi';

export default defineConfig({
  favicons: ['/favicon.ico'],
  outputPath: 'dist',
  hash: true,
  title: 'gc-config-fe',
  themeConfig: {
    logo: '/svgs/logo.svg',
    footer: 'Copyright © 2024 | 云平台部-前端研发团队',
    socialLinks: {
      gitlab: 'http://codelab.msxf.com/gc-pbs/gc-configs-fe/-/tree/dev-sit'
    },
    nav: [
      {
        title: '指南',
        link: '/guide/start'
      },
      {
        title: '@msxf/ms-cli',
        link: '/ms-cli/node'
      },
      {
        title: '@msxf/umiconfig',
        link: '/umi-config'
      },
      {
        title: '组件',
        link: 'http://ui.msxf.msxfyun.test/components'
      },
      {
        title: 'Wiki',
        link: '/wiki/standard-development'
      },
      {
        title: '更新记录',
        link: '/version'
      }
    ],
    showLineNum: true,
    prefersColor: {
      switch: false
    }
  },
  resolve: {
    docDirs: ['src/docs', './CHANGELOG.md']
  },
  define: {
    'process.env.MSCLOUD_ENV_FE': 'sit'
  },
  theme: {
    // dumi 主题
    '@s-content-width': 'calc(100% - 10px)',
    '@s-sidebar-width': '240px',
    // antd 主题配置项，不影响组件样式
    '@primary-color': '#106FFB',
    '@font-size-base': '12px'
  }
  // more config: https://d.umijs.org/config
});
