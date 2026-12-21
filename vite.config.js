import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base './' : il sito funziona da qualunque cartella o indirizzo (Netlify, GitHub Pages...)
export default defineConfig({
  base: './',
  plugins: [vue()],
})
