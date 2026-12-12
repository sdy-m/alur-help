// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://help.alur.sdyworks.com',
  trailingSlash: 'never',
  build: { format: 'file' },
  server: { port: 3000, host: true },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
    server: { allowedHosts: true },
  },
});
