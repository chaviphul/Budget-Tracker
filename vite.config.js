import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/Budget-Tracker/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
