import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const fontFile = (pkg, file) => `./node_modules/@fontsource-variable/${pkg}/files/${file}`;

export default defineConfig({
  site: 'https://www.poppyflowerboutique.cy',
  // Keep Squarespace-style URLs: /about, /store/p/olive-plant (no trailing slash)
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [sitemap({ filter: (page) => !page.includes('/admin') && !page.endsWith('/404') })],
  image: { responsiveStyles: true },
  // Self-hosted, preloaded fonts with size-matched fallbacks (prevents layout shift)
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Playfair Display',
      cssVariable: '--font-serif',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [{ src: [fontFile('playfair-display', 'playfair-display-latin-wght-normal.woff2')], weight: '400 900', style: 'normal', display: 'swap' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Lora',
      cssVariable: '--font-body',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          { src: [fontFile('lora', 'lora-latin-wght-normal.woff2')], weight: '400 700', style: 'normal', display: 'swap' },
          { src: [fontFile('lora', 'lora-latin-wght-italic.woff2')], weight: '400 700', style: 'italic', display: 'swap' },
        ],
      },
    },
  ],
});
