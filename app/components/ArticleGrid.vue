<script setup lang="ts">
defineProps<{ items: ArticleSummary[] }>();
</script>

<template>
  <div class="grid">
    <article v-for="a in items" :key="a.slug" class="card">
      <div class="ph">
        <AppImage
          :name="a.image"
          :alt="a.imageAlt"
          sizes="(max-width: 560px) 100vw, (max-width: 820px) 80vw, 45vw"
        />
      </div>
      <p class="lbl meta">
        <b>{{ a.category }}</b> ·
        <time :datetime="a.date">{{ formatDate(a.date) }}</time>
      </p>
      <h3 class="dsp">
        <NuxtLink :to="`/journal/${a.slug}`">{{ a.title }}</NuxtLink>
      </h3>
      <p class="excerpt">{{ a.excerpt }}</p>
      <p class="lbl">{{ a.minutes }} min read</p>
    </article>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: clamp(1.8rem, 3vw, 3rem) clamp(1.4rem, 2.6vw, 2.6rem);
  align-items: start;
}
.card {
  position: relative;
}
.card:nth-child(3n + 1) {
  grid-column: 1 / 7;
}
.card:nth-child(3n + 2) {
  grid-column: 7 / 13;
  margin-top: 16%;
}
.card:nth-child(3n + 3) {
  grid-column: 2 / 7;
  margin-top: -6%;
}
.card:nth-child(3n + 1) .ph {
  aspect-ratio: 16 / 10;
}
.card:nth-child(3n + 2) .ph {
  aspect-ratio: 3 / 4;
}
.card:nth-child(3n + 3) .ph {
  aspect-ratio: 4 / 3;
}
.card:hover img {
  transform: scale(1.055);
}
.meta {
  margin-top: 1rem;
}
h3 {
  margin: 0.5rem 0 0.6rem;
  font-size: clamp(1.3rem, 1.9vw, 1.75rem);
  line-height: 1.15;
}
h3 a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
}
.card:hover h3 {
  color: var(--accent);
}
.excerpt {
  max-width: 44ch;
  margin-bottom: 0.8rem;
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--muted);
}
@media (max-width: 820px) {
  .card:nth-child(odd) {
    grid-column: 1 / 10;
    margin-top: 0;
  }
  .card:nth-child(even) {
    grid-column: 2 / 13;
    margin-top: 0;
  }
}
@media (max-width: 560px) {
  .card:nth-child(n) {
    grid-column: 1 / -1;
  }
}
</style>
