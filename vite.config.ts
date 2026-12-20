import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Di GitHub Pages situs dilayani dari /dashboard-ui/; workflow mengisi BASE_PATH.
  base: process.env.BASE_PATH ?? '/',
  plugins: [vue(), tailwindcss()],
  test: { environment: 'jsdom', include: ['src/**/*.test.ts'], setupFiles: ['src/test-setup.ts'] },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
