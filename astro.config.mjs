import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://musikmarketing.de',
  output: 'static',
  trailingSlash: 'always',
  outDir: 'dist',
  devToolbar: { enabled: false },
  build: { format: 'directory', inlineStylesheets: 'never' },
});
