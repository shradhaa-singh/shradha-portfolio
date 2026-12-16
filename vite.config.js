import react from '@vitejs/plugin-react'
import process from 'node:process'
import { defineConfig } from 'vite'

const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1]
const isUserSite = repositoryName?.endsWith('.github.io')

export default defineConfig({
  base:
    process.env.GITHUB_ACTIONS === 'true' && repositoryName && !isUserSite
      ? `/${repositoryName}/`
      : '/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
})
