
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  base: '/cogniverse/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(
          new URL('./index.html', import.meta.url)
        ),
        caseStudy: fileURLToPath(
          new URL('./case-study.html', import.meta.url)
        ),
      },
    },
  },
});
