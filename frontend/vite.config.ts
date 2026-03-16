import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // listen on 0.0.0.0 so you can use localhost, 127.0.0.1, or your machine IP
    port: 5173,
    strictPort: false, // try next port if 5173 is in use
    open: true,       // open browser when dev server starts
  },
})
