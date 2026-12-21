import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bettertests.js.org',
  integrations: [sitemap()],
});
