import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://pichuang.github.io',
  base: '/damin-website',
  integrations: [sitemap()],
});
