// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/ui", "@nuxt/image", "@nuxt/icon"],
  css: ["~/assets/css/tailwind.css"],
  runtimeConfig: {
    // Server-only runtime config (not exposed to client)
    databaseUrl: "",
    jwtSecret: "",
    jwtExpiresIn: "",
    cookieName: "",
    adminEmail: "",
    smtpHost: "",
    smtpPort: "",
    smtpUser: "",
    smtpPass: "",
    baseUrl: "",
  },
});
