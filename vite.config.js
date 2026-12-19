import { resolve } from 'node:path';
import { sites } from '@openai/sites-vite-plugin';
import { defineConfig } from 'vite';
import { GYEONGGI_CITIES } from './src/gyeonggi-cities.js';

export default defineConfig({
  plugins: [sites()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        about: resolve(process.cwd(), 'about.html'),
        ...Object.fromEntries(
          Object.values(GYEONGGI_CITIES).map((code) => [code, resolve(process.cwd(), `resto_${code}.html`)]),
        ),
      },
    },
  },
});
