import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages 는 프로젝트 서브패스(https://yazii4362.github.io/WAWA_tarot/),
  // Vercel 은 도메인 루트(/)로 서빙한다.
  base: process.env.VERCEL ? "/" : "/WAWA_tarot/",
})
