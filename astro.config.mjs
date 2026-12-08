import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import externalLinksInNewTab from './src/integrations/new-tab.mjs';

// The live domain. Change to 'https://felixwalker.scot' when the new domain is pointed at Cloudflare Pages.
export default defineConfig({
  site: 'https://felixgwalker.com',
  output: 'static',
  build: { format: 'file' },
  integrations: [sitemap(), externalLinksInNewTab()],
});
