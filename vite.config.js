import { defineConfig } from 'vite';
import vituum from 'vituum';
import pug from '@vituum/vite-plugin-pug';

export default defineConfig(({ command }) => {
  // Vituum resolves its pages directory against the working directory during
  // builds and against the Vite root during development, so the path needs to
  // be expressed relative to each one.
  const isBuild = command === 'build';

  return {
    // All source HTML, styles, and scripts live under src. Static files stay in
    // /static so they can be served from the site root during development.
    root: 'src',

    plugins: [
      vituum({
        // This project imports its SCSS and JS explicitly from the layout, so
        // Vituum's automatic +.css / +.js aggregation is not used.
        imports: {
          paths: []
        },
        pages: {
          root: isBuild ? './src' : './',
          dir: isBuild ? './src/pug/pages' : './pug/pages',
          // The home page lives at src/index.pug instead of src/pug/pages.
          ignoredPaths: ['index.html']
        }
      }),
      pug()
    ],

    // Source images and other static files live in /static. Vite serves them
    // from the site root in development and copies them into /public on build.
    publicDir: '../static',

    build: {
      // The compiled site (HTML, CSS, JS and static assets) is written here.
      outDir: '../public',
      emptyOutDir: true,
      cssCodeSplit: false,

      rolldownOptions: {
        input: ['index.pug', 'pug/pages/**/*.pug'],

        output: {
          entryFileNames: 'scripts/[name].js',
          chunkFileNames: (chunkInfo) => `scripts/${chunkInfo.name === 'scripts' ? 'index' : chunkInfo.name}.js`,

          assetFileNames: (assetInfo) => {
            if (assetInfo.names?.some((name) => name.endsWith('.css'))) {
              return 'css/main.css';
            }

            return 'assets/[name][extname]';
          }
        }
      }
    }
  };
});
