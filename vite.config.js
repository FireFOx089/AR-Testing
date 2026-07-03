import { defineConfig } from 'vite'

export default defineConfig({
  // publicDir: 'public' ensures the public/assets/ folder is copied into dist/assets/
  publicDir: 'public',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: 'index.html'
    }
  },
  server: {
    host: true
  }
})
