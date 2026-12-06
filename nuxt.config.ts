export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  vite: { dev: { sourcemap: {} } },

  hooks: {
    "vite:extendConfig"(config) {
      // Nuxt 4.7 still supplies Vite's deprecated CSS sourcemap option.
      if (config.css?.devSourcemap === undefined) return;
      config.dev!.sourcemap = { css: config.css.devSourcemap };
      delete config.css.devSourcemap;
    },
  },

  modules: ["@nuxt/fonts"],

  css: [
    "lenis/dist/lenis.css",
    "~/assets/css/tokens.css",
    "~/assets/css/base.css",
  ],

  app: {
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      htmlAttrs: { lang: "en" },
      meta: [{ name: "theme-color", content: "#10100F" }],
    },
  },

  fonts: {
    families: [
      {
        name: "Instrument Serif",
        provider: "npm",
        weights: [400],
        styles: ["normal", "italic"],
        subsets: ["latin", "latin-ext"],
        preload: { subsets: ["latin"], styles: ["normal"] },
      },
      {
        name: "Manrope Variable",
        provider: "npm",
        weights: ["200 800"],
        styles: ["normal"],
        subsets: ["latin", "latin-ext"],
        preload: { subsets: ["latin"] },
      },
      {
        name: "IBM Plex Mono",
        provider: "npm",
        weights: [400, 500],
        styles: ["normal"],
        subsets: ["latin", "latin-ext"],
      },
    ],
  },
});
