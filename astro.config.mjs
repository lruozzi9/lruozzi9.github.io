import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://lruozzi9.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});
