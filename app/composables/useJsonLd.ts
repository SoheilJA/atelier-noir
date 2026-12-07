import type { MaybeRefOrGetter } from "vue";

export function useJsonLd(key: string, data: MaybeRefOrGetter<object>) {
  useHead(() => ({
    script: [
      {
        key: `schema-${key}`,
        type: "application/ld+json",
        // Prevent content containing HTML from closing the script element.
        innerHTML: JSON.stringify(toValue(data)).replace(/</g, "\\u003c"),
      },
    ],
  }));
}
