import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // The site is published from the `myPortfolio2.0` project repository.
  // GitHub Pages needs this path prefix for assets; local development uses `/`.
  base: process.env.GITHUB_ACTIONS ? '/myPortfolio2.0/' : '/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
})
