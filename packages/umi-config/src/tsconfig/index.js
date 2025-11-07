module.exports = {
  compilerOptions: {
    target: 'esnext',
    module: 'esnext',
    moduleResolution: 'node',
    resolveJsonModule: true,
    importHelpers: true,
    jsx: 'react-jsx',
    esModuleInterop: true,
    sourceMap: true,
    skipLibCheck: true,
    baseUrl: './',
    noEmit: true,
    strict: true,
    paths: {
      '@/*': ['src/*'],
      '@@/*': ['src/.umi/*']
    },
    allowSyntheticDefaultImports: true
  },
  include: ['src/**/*', 'config/**/*', 'typings.d.ts', 'src'],
  exclude: ['node_modules', 'lib', 'es', 'dist', 'typings', '**/__test__', 'test', 'docs', 'tests']
};
