declare module '*.css';
declare module '*.png';
declare module '*.jpg';
declare module '*.svg';
declare module '*.js';
declare module '*.less' {
  const classes: Readonly<Record<string, string>>;
  export default classes;
}
declare module 'download-git-repo';
