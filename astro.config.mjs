// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://azmiaf.site',
  output: 'static',
  integrations: [
    sitemap({
      // /og cuma halaman utilitas generate gambar, bukan konten
      filter: (page) => !page.includes('/og'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});