import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  root: fileURLToPath(new URL('./react', import.meta.url)),
  plugins: [react()],
  base: '/test/core/react/',
  css: {
    devSourcemap: true
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./react/src', import.meta.url))
    }
  },
    build: {
    outDir: '../dist/react',
    emptyOutDir: true,
    cssCodeSplit: true,

    rollupOptions: {
      output: {
        entryFileNames: 'js/[name].js',
        chunkFileNames: 'js/[name].js',
        assetFileNames: assetInfo => {
          const name = assetInfo.name || ''

          if (name.endsWith('.css')) {
            return 'css/[name][extname]'
          }

          return 'assets/[name][extname]'
        }
      }
    }
  },
  server: {
    port: 5173,
    strictPort: true,
    host: '0.0.0.0'
  }
})
