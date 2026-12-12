import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const fontFile = (pkg, file, scope = '@fontsource-variable') => `./node_modules/${scope}/${pkg}/files/${file}`;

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
      name: 'Instrument Serif',
      cssVariable: '--font-serif',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          { src: [fontFile('instrument-serif', 'instrument-serif-latin-400-normal.woff2', '@fontsource')], weight: '400', style: 'normal', display: 'swap' },
          { src: [fontFile('instrument-serif', 'instrument-serif-latin-400-italic.woff2', '@fontsource')], weight: '400', style: 'italic', display: 'swap' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Karla',
      cssVariable: '--font-body',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          { src: [fontFile('karla', 'karla-latin-wght-normal.woff2')], weight: '200 800', style: 'normal', display: 'swap' },
        ],
      },
    },
  ],
});
