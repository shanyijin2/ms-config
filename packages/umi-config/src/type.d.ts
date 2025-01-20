type CSSModuleClasses = Readonly<Record<string, string>>;
declare module '*.css' {
  const classes: CSSModuleClasses;
  export default classes;
}
declare module '*.scss' {
  const classes: CSSModuleClasses;
  export default classes;
}
declare module '*.sass' {
  const classes: CSSModuleClasses;
  export default classes;
}
declare module '*.less' {
  const classes: CSSModuleClasses;
  export default classes;
}
declare module '*.styl' {
  const classes: CSSModuleClasses;
  export default classes;
}
declare module '*.stylus' {
  const classes: CSSModuleClasses;
  export default classes;
}

declare module '*.js';

// images
declare module '*.jpg' {
  const src: string;
  export default src;
}
declare module '*.jpeg' {
  const src: string;
  export default src;
}
declare module '*.png' {
  const src: string;
  export default src;
}
declare module '*.gif' {
  const src: string;
  export default src;
}
declare module '*.svg' {
  import type * as React from 'react';
  export const ReactComponent: React.FunctionComponent<
    React.SVGProps<SVGSVGElement> & { title?: string }
  >;

  const src: string;
  export default src;
}
declare module '*.ico' {
  const src: string;
  export default src;
}
declare module '*.webp' {
  const src: string;
  export default src;
}
declare module '*.avif' {
  const src: string;
  export default src;
}

// media
declare module '*.mp4' {
  const src: string;
  export default src;
}
declare module '*.webm' {
  const src: string;
  export default src;
}
declare module '*.ogg' {
  const src: string;
  export default src;
}
declare module '*.mp3' {
  const src: string;
  export default src;
}
declare module '*.wav' {
  const src: string;
  export default src;
}
declare module '*.flac' {
  const src: string;
  export default src;
}
declare module '*.aac' {
  const src: string;
  export default src;
}

// fonts
declare module '*.woff' {
  const src: string;
  export default src;
}
declare module '*.woff2' {
  const src: string;
  export default src;
}
declare module '*.eot' {
  const src: string;
  export default src;
}
declare module '*.ttf' {
  const src: string;
  export default src;
}
declare module '*.otf' {
  const src: string;
  export default src;
}

// other
declare module '*.wasm' {
  const initWasm: (options: WebAssembly.Imports) => Promise<WebAssembly.Exports>;
  export default initWasm;
}
declare module '*.webmanifest' {
  const src: string;
  export default src;
}
declare module '*.pdf' {
  const src: string;
  export default src;
}
declare module '*.txt' {
  const src: string;
  export default src;
}

// 常用依赖
declare module 'antd' {
  export * from 'antd/es/index';
}

declare module '@ant-design/icons' {
  export { default } from '@ant-design/icons/lib/components/Icon';
  export { default as createFromIconfontCN } from '@ant-design/icons/lib/components/IconFont';
  export * from '@ant-design/icons/lib/components/twoTonePrimaryColor';
  export * from '@ant-design/icons/lib/icons/index';
  import AndIcons from '@ant-design/icons/lib';
  export = AndIcons;
}

declare module 'react' {
  import React from '@types/react';
  export = React;
}

declare module 'dayjs' {
  import Dayjs from 'dayjs/index';
  export = Dayjs;
}

declare module 'umi' {
  import UMI from 'umi/index';
  export = UMI;
}

declare module 'ahooks' {
  import AHOOKS from 'ahooks/es/index';
  export = AHOOKS;
}

declare module 'moment' {
  import { Dayjs } from 'dayjs';
  export = Dayjs;
}

declare module 'lodash' {
  import Lodash from 'lodash/index';
  export = Lodash;
}
