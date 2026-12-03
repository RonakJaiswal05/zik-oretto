export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss', '@nuxt/image'],
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },

  features: {
    inlineStyles: true,
  },

  runtimeConfig: {
    brevoApiKey: process.env.BREVO_API_KEY ?? '',
    toEmail:     process.env.TO_EMAIL ?? 'hello@oretto.com',
    fromEmail:   process.env.FROM_EMAIL ?? 'noreply@oretto.com',
    fromName:    process.env.FROM_NAME ?? 'Oretto',
    public: {
      siteUrl: process.env.SITE_URL ?? 'https://oretto.com',
    },
  },

  nitro: {
    compressPublicAssets: { gzip: true, brotli: true },
    rollupConfig: {
      external: ['better-sqlite3'],
    },
    publicAssets: [
      {
        dir: 'public',
        maxAge: 31536000,
      }
    ],
    routeRules: {
      '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/_ipx/**':  { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/api/furniture':    { headers: { 'cache-control': 'public, s-maxage=60, stale-while-revalidate=300' } },
      '/api/furniture/**': { headers: { 'cache-control': 'public, s-maxage=60, stale-while-revalidate=300' } },
      '/api/clothing':     { headers: { 'cache-control': 'public, s-maxage=60, stale-while-revalidate=300' } },
      '/api/clothing/**':  { headers: { 'cache-control': 'public, s-maxage=60, stale-while-revalidate=300' } },
      '/api/categories':   { headers: { 'cache-control': 'public, s-maxage=300, stale-while-revalidate=600' } },
    }
  },

  image: {
    // The production VPS's virtual CPU lacks SSE4, so sharp (used by ipx) can't run there.
    // Its apps/store/.env sets IMAGE_PROVIDER=none to serve images as-is.
    provider: process.env.IMAGE_PROVIDER || 'ipx',
    quality: 80,
    format: ['webp'],
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Oretto — Timeless Design',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Built on balance, driven by purpose. Defined by timeless design and quiet luxury.' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,400;1,500;1,600&display=swap',
          media: 'print',
          onload: "this.media='all'"
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap',
          media: 'print',
          onload: "this.media='all'"
        }
      ],
      noscript: [
        { innerHTML: '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,400;1,500;1,600&display=swap">' },
        { innerHTML: '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap">' }
      ]
    }
  }
})
