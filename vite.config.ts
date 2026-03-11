import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path para GitHub Pages: https://brayanagudelo18.github.io/BarberTen/
export default defineConfig({
  base: '/BarberTen/',
  build: {
    outDir: 'docs',
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
