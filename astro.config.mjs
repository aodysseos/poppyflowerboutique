import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.poppyflowerboutique.cy',
  // Keep Squarespace-style URLs: /about, /store/p/olive-plant (no trailing slash)
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') && !page.endsWith('/404') })],
  image: { responsiveStyles: true },
});
