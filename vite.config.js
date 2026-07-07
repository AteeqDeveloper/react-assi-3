import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/assignment-3/', // Aapki repo ka jo bhi exact naam hai wo yahan aayega
  plugins: [react()],
})