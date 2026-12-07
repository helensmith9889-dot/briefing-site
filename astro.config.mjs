import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://briefing-site.pages.dev',
  trailingSlash: 'never',
  build: {
    format: 'directory',
  },
});
