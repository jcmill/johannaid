
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    cssCodeSplit: false,

    rollupOptions: {
      output: {
        entryFileNames: 'js/main.js',

        assetFileNames: (assetInfo) => {
          if (assetInfo.names?.endsWith('.css')) {
            return 'css/main.css';
          }

          return 'assets/[name][extname]';
        }
      }
    }
  }
});
