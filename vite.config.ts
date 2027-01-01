import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Installs new versions right away, UpdateDialog then asks to refresh
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'favicon.ico', 'apple-touch-icon-180x180.png'],
      manifest: {
        id: '/',
        name: 'WhyCry',
        short_name: 'WhyCry',
        description: 'Track when and why you cry.',
        lang: 'en',
        start_url: '/',
        display: 'standalone',
        // Keep in sync with src/themes.ts and index.html
        theme_color: '#243342',
        background_color: '#c8e4ee',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,woff2}'],
        globIgnores: [
          '**/*-cyrillic-*',
          // Parts of jspdf that are never used
          '**/html2canvas-*',
          '**/purify.es-*',
          '**/index.es-*',
        ],
        // Firebase Hosting serves the Google sign-in handler under /__/,
        // so the service worker must not answer those URLs with the app.
        navigateFallbackDenylist: [/^\/__\//],
      },
    }),
  ],
})
