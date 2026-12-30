export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxtjs/sitemap'],
  site: { url: 'https://example.com', name: 'Мой блог' },
  typescript: { strict: true },
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml'],
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      link: [{ rel: 'alternate', type: 'application/rss+xml', href: '/rss.xml' }],
    },
  },
  runtimeConfig: {
    databaseUrl: process.env.DATABASE_URL ?? '',
    adminEmail: process.env.ADMIN_EMAIL ?? '',
    adminPasswordHash: process.env.ADMIN_PASSWORD_HASH ?? '',
    public: {},
  }
})
