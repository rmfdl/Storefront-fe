import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true, // atau '0.0.0.0'
    port: 5173,
    // Tambahkan allowedHosts untuk tunnel URL
    allowedHosts: [
      'wo9hhkufr.localto.net',
      'localhost'
    ],
    // Proxy untuk API calls
    proxy: {
      '/api': {
        target: 'https://ug4jqnv8t.localto.net:4000',
        changeOrigin: true,
        secure: false,
      }
    }
  },
  resolve: {
    alias: {
      '@/': '/src/',
    },
  },
})