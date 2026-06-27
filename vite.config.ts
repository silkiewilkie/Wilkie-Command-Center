import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base must match the GitHub Pages project subpath (the repo name).
// Change to '/' if you later deploy to a custom domain or a <user>.github.io repo.
export default defineConfig({
  base: '/Wilkie-Command-Center/',
  plugins: [react()],
})
