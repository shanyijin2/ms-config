import { defineConfig } from 'father';

export default defineConfig({
  cjs: {
    output: 'lib',
    ignores: ['src/**/__demo__/**', 'src/__docs__/**']
  }
});
