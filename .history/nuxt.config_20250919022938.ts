// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', '@nuxt/image', '@nuxtjs/tailwindcss'],
  tailwindcss: {
    // ixtiyoriy sozlamalar
    exposeConfig: true,
    viewer: true,
    // config fayl yo‘llari bo‘yicha content'ni sozlash mumkin
  }
})