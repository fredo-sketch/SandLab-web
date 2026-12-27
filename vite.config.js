import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Halaman utama + halaman contoh desain (/contoh/warung/, /contoh/laundry/, /contoh/fashion/).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        warung: resolve(import.meta.dirname, 'contoh/warung/index.html'),
        laundry: resolve(import.meta.dirname, 'contoh/laundry/index.html'),
        fashion: resolve(import.meta.dirname, 'contoh/fashion/index.html'),
      },
    },
  },
})
