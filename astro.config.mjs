// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://engineer-writes.pages.dev',
  output: 'static',
  integrations: [sitemap()],
});
