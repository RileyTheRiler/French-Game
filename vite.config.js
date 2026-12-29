import { portableFiles } from './scripts/portable/index.mjs'
import { starterSpeech } from './scripts/starter-speech.mjs'
import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Keep the full listening course, speaking models and first words ready
// offline. Extra vocabulary packs are cached on demand or by language.
const starterPacks = ['fr', 'es'].flatMap(lang => {
  const index = JSON.parse(readFileSync(new URL(`./src/learning/data/${lang}-speech.json`, import.meta.url), 'utf8'))
  return index.files.slice(0, index.core).map(name => 'speech/' + name)
})

export default defineConfig({
  plugins: [
    react(),
    starterSpeech(),
    portableFiles(),
    {
      name: 'lingolift-release',
      apply: 'build',
      generateBundle() {
        const commit = process.env.VERCEL_GIT_COMMIT_SHA
        if (/^[a-f0-9]{40}$/.test(commit || '')) {
          this.emitFile({ type: 'asset', fileName: 'release.json', source: JSON.stringify({ commit }) })
        }
      }
    },
    VitePWA({
      // An open tab still needs the lazy chunks from its own build. Let
      // the browser activate updates after the final old client closes.
      registerType: 'prompt',
      includeAssets: ['lingolift.svg', 'apple-touch-icon.png', 'ipa-dict-LICENSE.txt', 'speech-credits.txt', ...starterPacks],
      manifest: {
        name: 'LingoLift · French and Spanish',
        short_name: 'LingoLift',
        description: 'Explore an evolving world and practise French or Spanish through games, stories and conversation.',
        theme_color: '#faf8f0',
        background_color: '#faf9f2',
        display: 'standalone',
        id: '/',
        start_url: '/',
        scope: '/',
        lang: 'en',
        categories: ['education', 'games'],
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ],
        shortcuts: [
          {
            name: 'Daily Mix',
            short_name: 'Daily',
            description: 'Start your daily practice session',
            url: '/practice/mixed',
            icons: [{ src: 'pwa-192x192.png', sizes: '192x192' }]
          },
          {
            name: 'Spaced review',
            short_name: 'Study',
            description: 'Practise cards due for review',
            url: '/practice/review',
            icons: [{ src: 'pwa-192x192.png', sizes: '192x192' }]
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,mp3,wav,woff,woff2}', 'speech/comparisons.json', 'speech/comparisons-*.bin', 'assets/fr-lookup-*.json'],
        navigateFallback: 'index.html',
        // The game file and playtest sheet are opt-in downloads.
        // Never install them automatically or serve the app shell in their place.
        globIgnores: ['downloads/**'],
        navigateFallbackDenylist: [/^\/api/, /^\/downloads\//],
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.destination === 'image',
            handler: 'CacheFirst',
            options: {
              cacheName: 'images-cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 30 * 24 * 60 * 60 // 30 Days
              }
            }
          },
          {
            urlPattern: ({ request }) => request.destination === 'audio',
            handler: 'CacheFirst',
            options: {
              cacheName: 'audio-cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 30 * 24 * 60 * 60 // 30 Days
              }
            }
          }
        ]
      },
      devOptions: {
        enabled: false,
        type: 'module'
      }
    })
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'course-fr': ['./src/learning/data/fr.js'],
          'course-es': ['./src/learning/data/es.js'],
          'french-ipa': ['./src/pronunciation/fr.json'],
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-animation': ['framer-motion'],
          'vendor-i18n': ['i18next', 'react-i18next', 'i18next-browser-languagedetector']
        }
      }
    },
    chunkSizeWarningLimit: 500,
    sourcemap: false
  }
})
