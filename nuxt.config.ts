export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',

  devtools: {
    enabled: true
  },

  css: [
    '~/assets/css/app.css',
  ],

  modules: ['@nuxt/fonts', '@nuxt/scripts'],

  fonts: {
    provider: 'fontsource',

    defaults: {
      weights: [400, 500, 600],
    },
  },

  scripts: {
    registry: {
      googleAnalytics: {
        id: 'UA-102069378-1',
      },
    },
  },
});
