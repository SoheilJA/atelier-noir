<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const notFound = computed(() => props.error.status === 404);

useSiteSchema();
useSeo({
  title: () =>
    notFound.value ? "Page not found" : "Something went wrong",
  description: "This page is unavailable. Explore the architecture, interiors, journal and studio of ATELIER NOIR in Copenhagen, or return home to find your next destination.",
  noindex: true,
});
</script>

<template>
  <NuxtLayout>
    <section class="error s-black">
      <div class="wrap">
        <p class="lbl">
          <b>{{ error.status }}</b>
        </p>
        <h1 class="dsp h-page">
          <template v-if="notFound"
            >Some spaces are still <em>undiscovered.</em></template
          >
          <template v-else>Something went <em>wrong.</em></template>
        </h1>
        <button
          type="button"
          class="btn btn-solid"
          @click="clearError({ redirect: '/' })"
        >
          Back to Home
        </button>
      </div>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error {
  display: flex;
  align-items: center;
  min-height: 100svh;
  padding-block: 140px 80px;
}
h1 {
  max-width: 14ch;
  margin-block: 1.5rem 2.5rem;
}
</style>
