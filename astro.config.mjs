import { defineConfig } from 'astro/config'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/resort',
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()]
  }
})
