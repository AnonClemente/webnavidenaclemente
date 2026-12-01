import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite es la herramienta que compila y sirve el proyecto.
// - dev: levanta un servidor local para desarrollar (npm run dev)
// - build: genera la carpeta dist/ lista para subir a Internet (npm run build)
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
  server: {
    port: 5173,
    open: true,
  },
})
