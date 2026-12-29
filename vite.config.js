import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// One HTML file for each page, so every page has a real link to give to Google Play.
const pages = ['index', 'updates', 'privacy', 'delete-data', 'feedback'];

export default defineConfig({
  base: './',
  plugins: [react()],
  build: { rollupOptions: { input: Object.fromEntries(pages.map((p) => [p, resolve(import.meta.dirname, p + '.html')])) } },
});
