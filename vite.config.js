import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png'],
      manifest: {
        name: 'JOLiC 5.0 Lyrics',
        short_name: 'JOLiC 5.0',
        description: 'Judah Olorunmaiye Live in Concert — JOLiC 5.0 Official Lyrics PWA',
        theme_color: '#0d0a09',
        background_color: '#0d0a09',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,json,jpg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: /^https?:\/\/(?:[^/]+\.)?(?:youtube\.com|youtube-nocookie\.com|ytimg\.com|googlevideo\.com)(?:\/|$)/i,
            handler: 'NetworkOnly',
          },
          {
            urlPattern: /^https?:\/\/(?:[^/]+\.)*vercel-storage\.com(?:\/|$)/i,
            handler: 'NetworkOnly',
          },
        ],
      }
    })
  ]
});
