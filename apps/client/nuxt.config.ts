import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  css: ["~/assets/css/root.css"],
  vite: { plugins: [tailwindcss()] },
  runtimeConfig: {
    public: {
      baseURL: process.env.NUXT_BASE_URL,
    },
  },
  app: {
    head: {
      title: "Weave",
      htmlAttrs: { lang: "zh-CN" },
    },
  },
});
