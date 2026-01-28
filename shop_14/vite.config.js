import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import vitePluginSvgr from 'vite-plugin-svgr'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      src: path.resolve(__dirname, 'src'),
      "@app": path.resolve(__dirname, 'src/app'),
      "@entities": path.resolve(__dirname, 'src/entities'),
      "@pages": path.resolve(__dirname, 'src/pages'),
      "@shared": path.resolve(__dirname, 'src/shared'),
      "@widgets": path.resolve(__dirname, 'src/widgets'),
    }
  },
  plugins: [
    react(),
    vitePluginSvgr()
  ],
})
