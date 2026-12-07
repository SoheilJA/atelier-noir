import type { MaybeRefOrGetter } from "vue";

interface SeoOptions {
  title: MaybeRefOrGetter<string>;
  description: string;
  image?: { src: string; alt: string };
  type?: "website" | "article";
  path?: string;
  home?: boolean;
  noindex?: boolean;
  breadcrumbs?: { name: string; path: string }[];
}

export function useSeo(options: SeoOptions) {
  const route = useRoute();
  const config = useRuntimeConfig();
  const absoluteUrl = (path: string) => new URL(path, config.public.siteUrl).href;
  const path = computed(() =>
    (options.path ?? route.path).split(/[?#]/)[0]!.replace(/\/+$/, "") || "/",
  );
  const url = computed(() => absoluteUrl(path.value));
  const title = computed(() =>
    options.home
      ? `ATELIER NOIR \u2014 ${toValue(options.title)}`
      : `${toValue(options.title)} \u2014 ATELIER NOIR`,
  );
  const image = absoluteUrl(options.image?.src ?? "/og/default.jpg");
  const imageAlt = options.image?.alt ?? "ATELIER NOIR - Architecture and spatial design, Copenhagen";

  useHead(() => ({ link: [{ key: "canonical", rel: "canonical", href: url.value }] }));
  useSeoMeta({
    title: () => title.value,
    description: options.description,
    robots: options.noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large",
    ogTitle: () => title.value,
    ogDescription: options.description,
    ogType: options.type ?? "website",
    ogUrl: () => url.value,
    ogSiteName: "ATELIER NOIR",
    ogImage: image,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: "image/jpeg",
    ogImageAlt: imageAlt,
    ogLocale: "en_DK",
    twitterCard: "summary_large_image",
    twitterTitle: () => title.value,
    twitterDescription: options.description,
    twitterImage: image,
    twitterImageAlt: imageAlt,
  });

  if (!options.home && !options.noindex) {
    useJsonLd("breadcrumbs", () => ({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { name: "Home", path: "/" },
        ...(options.breadcrumbs ?? []),
        { name: toValue(options.title), path: path.value },
      ].map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: absoluteUrl(item.path),
      })),
    }));
  }

  return { url, absoluteUrl };
}
