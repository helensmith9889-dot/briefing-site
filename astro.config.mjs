import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://briefing-site.pages.dev',
  trailingSlash: 'never',
  compressHTML: true,
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
});
