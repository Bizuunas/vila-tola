// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  outDir: './dist',
  i18n: {
    defaultLocale: 'lt',
    locales: ['lt', 'en'],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
