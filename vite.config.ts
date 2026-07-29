import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'remove-crossorigin',
      transformIndexHtml: {
        order: 'post',
        handler(html) {
          return html.replace(/(<(?:script|link)\s[^>]*?)\s*crossorigin\b/g, '$1')
        },
      },
    },
  ],
  build: {
    rollupOptions: {
      input: 'newtab.html',
    },
    outDir: 'dist',
    assetsDir: 'assets',
  },
  base: '',
})
