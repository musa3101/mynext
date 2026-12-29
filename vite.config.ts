import { defineConfig } from 'vite';

const resolveHtml = (relPath: string) =>
  decodeURIComponent(new URL(relPath, import.meta.url).pathname);

export default defineConfig({
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: resolveHtml('./index.html'),
        proyecto: resolveHtml('./proyecto.html'),
        planes: resolveHtml('./planes.html'),
        reservar: resolveHtml('./reservar.html'),
        avisoLegal: resolveHtml('./aviso-legal.html'),
        privacidad: resolveHtml('./privacidad.html'),
        cookies: resolveHtml('./cookies.html'),
      },
    },
  },
});
