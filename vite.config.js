import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/Jelly_aid/',
  plugins: [
    tailwindcss(),
  ],
})