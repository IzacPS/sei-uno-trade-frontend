// https://nuxt.com/docs/getting-started/upgrade#testing-nuxt-4
export default defineNuxtConfig({
  // Ativa Nuxt 4 compatibilityVersion
  future: {
    compatibilityVersion: 4,
  },

  compatibilityDate: '2024-11-01',

  devtools: { enabled: true },

  modules: [
    '@nuxt/ui'
  ],

  // Global CSS
  css: ['~/assets/css/main.css'],

  // Configuração do NuxtUI v3
  ui: {
    icons: ['lucide']
  },

  // TypeScript strict mode
  typescript: {
    strict: true,
    typeCheck: false
  },

  // App config
  app: {
    head: {
      title: 'ConectaSEI - Gestão Inteligente de Processos SEI',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Gestão inteligente de processos administrativos SEI' }
      ],
      link: [
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap' }
      ]
    }
  },

  // Runtime config for API
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8000/api'
    }
  },

  // SSR disabled for SPA mode
  ssr: false,

  // Experimental features para Nuxt 4
  experimental: {
    // Desabilita app manifest (evita erros em dev)
    appManifest: false
  }
})
