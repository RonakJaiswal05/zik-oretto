export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },

  components: {
    dirs: [{ path: '~/components', pathPrefix: false }],
  },

  runtimeConfig: {
    jwtSecret: process.env.JWT_SECRET ?? 'dev-secret-change-in-production',
    databaseUrl: process.env.DATABASE_URL ?? '../../oretto.db',
    b2KeyId: process.env.B2_KEY_ID ?? '',
    b2AppKey: process.env.B2_APP_KEY ?? '',
    b2Bucket: process.env.B2_BUCKET ?? 'oretto-media',
    b2Endpoint: process.env.B2_ENDPOINT ?? '',
    b2Cdn: process.env.B2_CDN ?? '',
    // When set, uploads are stored in this folder on the server instead of B2
    mediaDir: process.env.MEDIA_DIR ?? '',
    mediaPublicUrl: process.env.MEDIA_PUBLIC_URL ?? '',
    public: {
      storeUrl: process.env.STORE_URL ?? 'https://oretto.testingmcs.com',
    },
  },

  app: {
    buildAssetsDir: '/_admin_nuxt/',
    head: {
      title: 'Oretto Admin',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'robots', content: 'noindex, nofollow' },
      ],
    },
  },

  nitro: {
    compressPublicAssets: { gzip: true, brotli: false },
    rollupConfig: {
      external: ['better-sqlite3'],
    },
  },

  routeRules: {
    '/': { redirect: '/admin' },
  },
})
