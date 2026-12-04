<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    name: string;
    alt: string;
    sizes?: string;
    priority?: boolean;
  }>(),
  { sizes: "100vw", priority: false },
);

const src = (w: number) => `/images/${props.name}-${w}.webp`;
const srcset = computed(() =>
  [480, 800, 1200, 1920].map((w) => `${src(w)} ${w}w`).join(", "),
);
</script>

<template>
  <img
    :srcset="srcset"
    :sizes="sizes"
    :src="src(1200)"
    :alt="alt"
    :loading="priority ? 'eager' : 'lazy'"
    :fetchpriority="priority ? 'high' : undefined"
    decoding="async"
  />
</template>
