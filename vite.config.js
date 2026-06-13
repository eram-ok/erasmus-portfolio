import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base makes the built assets work on GitHub Pages even if
// the repository name or Pages URL path is different.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
