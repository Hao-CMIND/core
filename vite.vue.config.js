import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  root: fileURLToPath(new URL('./vue', import.meta.url)),
  plugins: [vue(), vueDevTools()],
  base: process.env.VITE_BASE_PATH || '/test/core/vue/',
  css: {
    devSourcemap: true
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./vue/src', import.meta.url))
    }
  },
  build: {
    outDir: '../dist/vue',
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
    port: 5174,
    strictPort: true,
    host: '0.0.0.0'
  }
})
