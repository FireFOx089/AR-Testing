import { defineConfig } from 'vite'

export default defineConfig({
  // publicDir: root '.' ensures the assets/ folder is copied into dist/
  // so paths like "assets/burger.glb" work correctly after build
  publicDir: '.',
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
