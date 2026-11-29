import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // Quand je déploie une nouvelle version, l'app se met à jour toute seule au prochain lancement
      registerType: 'autoUpdate',

      // Le "manifeste" : la carte d'identité de l'app installée (nom, icône, couleurs…)
      manifest: {
        name: 'Lis avec moi',
        short_name: 'Lis avec moi',
        description: 'Apprendre à lire avec Lumi, par le son et l’image',
        lang: 'fr',
        start_url: '/',
        display: 'standalone',          // ouverte comme une app : sans la barre de Safari
        background_color: '#1e2a4a',    // couleur de l'écran de démarrage (= --nuit)
        theme_color: '#1e2a4a',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },

      // Le "service worker" : met en cache tous les fichiers de l'app → elle marche hors-ligne.
      workbox: {
        // tout le code, les styles, la police (woff2), les icônes… ET les sons (m4a)
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,m4a}'],
        // toute URL de page (/lecture, /lecture/sons…) → index.html, même hors-ligne
        navigateFallback: '/index.html',
      },
    }),
  ],
  server: { host: true },
})
