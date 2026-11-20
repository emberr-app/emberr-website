// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://emberr.app',
  integrations: [react(), sitemap()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Alegreya',
      cssVariable: '--font-alegreya',
      fallbacks: ['Georgia', 'serif'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/alegreya_latin_variable.woff2'], weight: '400 900', style: 'normal', display: 'swap' },
          { src: ['./src/assets/fonts/alegreya_latin_italic_variable.woff2'], weight: '400 900', style: 'italic', display: 'swap' }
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
          { src: ['./src/assets/fonts/poppins_regular.ttf'], weight: 400, style: 'normal', display: 'swap' },
          { src: ['./src/assets/fonts/poppins_medium.ttf'], weight: 500, style: 'normal', display: 'swap' },
          { src: ['./src/assets/fonts/poppins_bold.ttf'], weight: 700, style: 'normal', display: 'swap' }
        ]
      }
    },
    {
      provider: fontProviders.local(),
      name: 'Fuzzy Bubbles',
      cssVariable: '--font-hand',
      fallbacks: ['cursive'],
      options: {
        variants: [
          { src: ['./src/assets/fonts/fuzzybubbles_regular.ttf'], weight: 400, style: 'normal', display: 'swap' }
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
          { src: ['./src/assets/fonts/jetbrainsmono_regular.ttf'], weight: 400, style: 'normal', display: 'swap' }
        ]
      }
    }
  ]
});
