import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
   server: {
    host: '0.0.0.0',
    port: process.env.PORT || 5173,
    allowedHosts: [
      'shopx-friontend.onrender.com',  // Your Render domain
      '.onrender.com',                 // Allow all Render subdomains
      'localhost'                      // Keep local development working
    ]
  },
  preview: {
    host: '0.0.0.0',
    port: process.env.PORT || 4173,
    allowedHosts: [
      'shopx-friontend.onrender.com',
      '.onrender.com',
      'localhost'
    ]
  },
})
