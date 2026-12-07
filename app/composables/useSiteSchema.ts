export function useSiteSchema() {
  const config = useRuntimeConfig();
  const origin = new URL(config.public.siteUrl).origin;

  useJsonLd("site", {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${origin}/#organization`,
        name: "ATELIER NOIR",
        legalName: site.legalName,
        url: `${origin}/`,
        logo: {
          "@type": "ImageObject",
          url: `${origin}/icon-512.png`,
          width: 512,
          height: 512,
        },
        email: site.email,
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        url: `${origin}/`,
        name: "ATELIER NOIR",
        inLanguage: "en-DK",
        publisher: { "@id": `${origin}/#organization` },
      },
    ],
  });
}
