import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Bản nhúng: một tệp IIFE (window.WSCanvas) + một tệp CSS, để dán vào prototype HTML.
export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: { outDir: 'dist-embed', emptyOutDir: true, cssCodeSplit: false,
    lib: { entry: 'src/embed.jsx', name: 'WSCanvas', formats: ['iife'], fileName: () => 'ws-canvas.js' } },
})
