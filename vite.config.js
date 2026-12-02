import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works at https://<user>.github.io/batjew/
// as well as on a custom domain.
export default defineConfig({
  base: './',
  plugins: [react()],
})
