import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Solo Leveling Tracker',
        short_name: 'SL Tracker',
        theme_color: '#1a1025',
        background_color: '#0d0b14',
        display: 'standalone',
        icons: [{ src: '/pwa-192.png', sizes: '192x192', type: 'image/png' }]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        runtimeCaching: [{
          urlPattern: /^https:\/\/api\.yourdomain\.com\/.*/i,
          handler: 'NetworkFirst',
          options: { networkTimeoutSeconds: 3, cacheName: 'api-cache' }
        }]
      }
    })
  ]
})