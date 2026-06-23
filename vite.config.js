import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base must match the GitHub Pages repo name for project-site hosting.
export default defineConfig({
  plugins: [react()],
  base: '/youtube-channel-blueprint-prompt-generator/',
})
