import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuracion de Vite para el servidor de desarrollo de la app.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
})
