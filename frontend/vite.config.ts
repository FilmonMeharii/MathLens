import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/auth': 'http://localhost:4000',
      '/practice': 'http://localhost:4000',
      '/admin': 'http://localhost:4000',
      '/interests': 'http://localhost:4000',
    }
  }
})
