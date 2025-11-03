/// <reference types="vitest" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // JSON files are automatically bundled when imported via ES modules
  // Vite handles JSON imports natively, so no special configuration needed
  build: {
    // Ensure JSON files are properly included in build output
    assetsInlineLimit: 4096, // Inline small assets (< 4kb) for better performance
    rollupOptions: {
      output: {
        // Organize output for better caching
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
      },
    },
  },
})
