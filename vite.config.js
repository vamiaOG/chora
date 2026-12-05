import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['neutral.html', 'icons/icon-192.png', 'icons/icon-512.png'],
      manifest: {
        name: 'chora',
        short_name: 'chora',
        description: 'Classic 4x4 sliding number puzzle game.',
        theme_color: '#1B4332',
        background_color: '#FAF8F5',
        display: 'standalone',
        start_url: './',
        scope: './',
        icons: [
          {
            src: './icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: './icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
        navigateFallback: 'index.html',
        navigateFallbackDenylist: [/neutral\.html$/],
        runtimeCaching: [],
      },
    }),
  ],
})
