// Import defineConfig helper from Vite configuration library
import { defineConfig } from 'vite'
// Import Vite React plugin to compile JSX syntax and enable fast refresh
import react from '@vitejs/plugin-react'

// Vite project configuration specification: https://vite.dev/config/
export default defineConfig({
  // Configure plugin middleware to handle React compiling
  plugins: [react()],
})
