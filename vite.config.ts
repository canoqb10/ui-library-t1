import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    dts({
         insertTypesEntry: true, 
         rollupTypes: true,
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/main.ts'),
      name: 'ui-library-t1',
      fileName: (format) => `ui-library-t1.${format}.js`,
      formats: ['es'],
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        },
        assetFileNames: (assetInfo: unknown) => {
          const info = assetInfo as { fileName?: string; name?: string };
          const filename = info.fileName ?? info.name;
          if (typeof filename === 'string' && filename.endsWith('.css')) {
            return 'index.css';
          }
          return filename ?? '';
        },
      }
    },
    cssCodeSplit: true,
    minify: true,
    target: 'esnext', 
  },
})


