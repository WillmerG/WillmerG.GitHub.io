import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // La CSP solo admite recursos propios: nada de fuentes o imágenes como data:.
  build: { assetsInlineLimit: 0 },
})
