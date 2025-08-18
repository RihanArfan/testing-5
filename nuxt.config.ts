// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxthub/core'],
  hub: {
    kv: true,
    cache: true,
    blob: true,
    bindings: {
      observability: {
        logs: true,
      },
    },
  },
})
