// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Canonical origin: used for sitemap.xml, canonical links and absolute OG URLs.
  site: 'https://hardtechvisionaries.com',
  // Build output goes to ./dist, which wrangler.jsonc serves as static assets.
  outDir: './dist',
  integrations: [
    sitemap({
      // Impressum and Datenschutz are noindex, so they stay out of the sitemap.
      filter: (page) => !page.includes('/impressum') && !page.includes('/datenschutz'),
    }),
  ],
  markdown: { smartypants: false },
});
