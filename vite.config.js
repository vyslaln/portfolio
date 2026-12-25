// Eklentiler ve Vite ayar yardımcısı | Plugins and the Vite config helper
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// JSX ve Tailwind desteği | JSX and Tailwind support
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
