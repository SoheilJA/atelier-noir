import { articles, categories } from "./app/utils/articles";
import { projects } from "./app/utils/projects";
import { services } from "./app/utils/services";

const siteUrl = new URL(
  process.env.NUXT_PUBLIC_SITE_URL || "https://atelier-noir.example.workers.dev",
).origin;
const contentRoutes = [
  ...projects.map((project) => `/projects/${project.slug}`),
  ...services.map((service) => `/services/${service.slug}`),
  ...articles.map((article) => `/journal/${article.slug}`),
  ...categories.map((category) => `/journal/category/${category.slug}`),
];

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  vite: { dev: { sourcemap: {} } },
  experimental: { prerenderErrorPages: [404] },

  hooks: {
    "vite:extendConfig"(config) {
      // Nuxt 4.7 still supplies Vite's deprecated CSS sourcemap option.
      if (config.css?.devSourcemap === undefined) return;
      config.dev!.sourcemap = { css: config.css.devSourcemap };
      delete config.css.devSourcemap;
    },
  },

  modules: ["@nuxt/fonts", "@nuxtjs/robots", "@nuxtjs/sitemap"],

  runtimeConfig: { public: { siteUrl } },
  site: {
    url: siteUrl,
    name: "ATELIER NOIR",
    defaultLocale: "en-DK",
    trailingSlash: false,
  },
  robots: {
    allow: "/",
    sitemap: "/sitemap.xml",
    credits: false,
    botDetection: false,
  },
  sitemap: {
    exclude: ["/200", "/404", "/200.html", "/404.html"],
    urls: articles.map((article) => ({
      loc: `/journal/${article.slug}`,
      lastmod: article.date,
    })),
    autoLastmod: false,
    xsl: false,
    credits: false,
    zeroRuntime: true,
  },
  nitro: {
    prerender: {
      routes: [...contentRoutes, "/robots.txt", "/sitemap.xml"],
    },
  },
  routeRules: {
    "/200.html": { robots: false },
    "/404.html": { robots: false },
  },

  css: [
    "lenis/dist/lenis.css",
    "~/assets/css/tokens.css",
    "~/assets/css/base.css",
  ],

  app: {
    pageTransition: { name: "page", mode: "out-in" },
    head: {
      htmlAttrs: { lang: "en" },
      viewport: "width=device-width, initial-scale=1",
      meta: [{ name: "theme-color", content: "#10100F" }],
      link: [
        { rel: "icon", href: "/favicon.ico", sizes: "any" },
        { rel: "icon", href: "/icon.svg", type: "image/svg+xml" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
        { rel: "manifest", href: "/manifest.webmanifest" },
      ],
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
