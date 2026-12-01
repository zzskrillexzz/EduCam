import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En desarrollo se sirve en "/", pero el build de producción debe usar
// la subcarpeta de GitHub Pages: https://zzskrillexzz.github.io/EduCam/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/EduCam/' : '/',
  plugins: [react()],
  build: {
    // GitHub Pages publica la carpeta /docs de la rama main
    outDir: 'docs',
  },
  server: {
    port: 5173,
    open: false,
  },
}))
