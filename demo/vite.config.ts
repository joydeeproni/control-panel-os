import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'

// The demo runs against the library SOURCE (no build step needed to test).
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { 'control-panel-os': resolve(__dirname, '../src/index.ts') },
    dedupe: ['react', 'react-dom'],
  },
})
