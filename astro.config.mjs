import { readFile, writeFile } from 'node:fs/promises';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://da-min.tw',
  integrations: [
    sitemap(),
    {
      name: 'sitemap-one-url-per-line',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          // 每筆網址獨立成行，方便用行數核對收錄筆數。
          const file = new URL('sitemap-0.xml', dir);
          const xml = await readFile(file, 'utf8');
          await writeFile(file, xml.replace(/<url>|<\/urlset>/g, '\n$&') + '\n');
        },
      },
    },
  ],
});
