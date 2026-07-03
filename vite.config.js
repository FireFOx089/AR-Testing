import { defineConfig } from 'vite'
import fs from 'fs'

export default defineConfig({
  server: {
    host: true,
    https: {
      key: fs.readFileSync('localhost-key.pem'),
      cert: fs.readFileSync('localhost.pem')
    }
  }
})
