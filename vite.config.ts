import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES === 'true' ? '/New-year-resolution-tracker/' : '/',
  test: { environment: 'jsdom', setupFiles: './src/test/setup.ts', clearMocks: true, exclude: ['e2e/**', 'node_modules/**'] },
})
