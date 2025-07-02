import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://jthiepler.com',
  integrations: [tailwind(), sitemap()],
  vite: {
    build: {
      // Improve JavaScript bundling
      minify: 'terser',
      cssMinify: true,
      terserOptions: {
        compress: {
          drop_console: true,
        },
      },
    },
    // Ensure proper handling of CSS variables and other assets
    css: {
      devSourcemap: true,
    },
  },
  // Ensure scripts work correctly
  outDir: './dist',
  publicDir: './public',
});