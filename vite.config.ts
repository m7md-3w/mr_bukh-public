import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss()
  ],
  server: {
    watch: {
      // Ignore specific folders or generated files from triggering hot reload
      ignored: ['/other', '/xlsx']
    }
  }
})
