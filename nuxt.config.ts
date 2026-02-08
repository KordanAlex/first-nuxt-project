// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: [
    '~/assets/css/reset.css',
    '~/assets/css/main.css',
    '~/assets/css/fonts/fonts.css'
  ],
  modules: ['@nuxt/fonts']
})