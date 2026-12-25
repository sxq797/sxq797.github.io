import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://sxq797.github.io',
  output: 'static',
  integrations: [sitemap()],
});
