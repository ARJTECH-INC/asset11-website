// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://arjtech-inc.github.io',
  base: '/asset11-website',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
