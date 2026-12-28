import { defineConfig } from 'vite';

const resolveHtml = (relPath: string) =>
  decodeURIComponent(new URL(relPath, import.meta.url).pathname);

export default defineConfig({
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: resolveHtml('./index.html'),
      },
    },
  },
});
