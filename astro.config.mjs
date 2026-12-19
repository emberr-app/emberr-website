// Astro settings for the site: the address, the sitemap and the four local fonts.
// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const hiddenPages = ['/compare/'];

export default defineConfig({
  site: 'https://emberr.app',
  integrations: [sitemap({ filter: (page) => !hiddenPages.some((path) => page.endsWith(path)) })],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Outfit',
      cssVariable: '--font-outfit',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/outfit_variable.woff2'], weight: '100 900', style: 'normal', display: 'swap' }
        ]
      }
    },
    {
      provider: fontProviders.local(),
      name: 'Poppins',
      cssVariable: '--font-poppins',
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/poppins_regular.woff2'], weight: 400, style: 'normal', display: 'swap' },
          { src: ['./src/assets/fonts/poppins_medium.woff2'], weight: 500, style: 'normal', display: 'swap' },
          { src: ['./src/assets/fonts/poppins_bold.woff2'], weight: 700, style: 'normal', display: 'swap' }
        ]
      }
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--font-jetbrains-mono',
      fallbacks: ['monospace'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/jetbrainsmono_regular.woff2'], weight: 400, style: 'normal', display: 'swap' }
        ]
      }
    },
    {
      provider: fontProviders.local(),
      name: 'Fuzzy Bubbles',
      cssVariable: '--font-fuzzy-bubbles',
      fallbacks: ['cursive'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/fuzzybubbles_regular.woff2'], weight: 400, style: 'normal', display: 'swap' }
        ]
      }
    }
  ]
});
