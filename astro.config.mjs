import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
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