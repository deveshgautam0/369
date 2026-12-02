import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://threesixtynine.co.uk',
  integrations: [sitemap()],
  trailingSlash: 'never',
  build: { format: 'directory' }
});
