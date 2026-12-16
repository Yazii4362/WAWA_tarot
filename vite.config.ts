import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 프로젝트 서브패스 (https://yazii4362.github.io/WAWA_tarot/)
  base: "/WAWA_tarot/",
})
