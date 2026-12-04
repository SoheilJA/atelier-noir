<script setup lang="ts">
defineProps<{ items: ProjectSummary[] }>();
</script>

<template>
  <div class="grid">
    <article v-for="(p, i) in items" :key="p.slug" class="card">
      <div class="ph">
        <AppImage
          :name="p.image"
          :alt="`${p.title}, ${p.location}`"
          sizes="(max-width: 560px) 100vw, (max-width: 820px) 80vw, 55vw"
        />
      </div>
      <div class="meta">
        <div>
          <p class="lbl">
            <b>{{ String(i + 1).padStart(2, "0") }}</b> — {{ p.category }}
          </p>
          <h3 class="dsp title">
            <NuxtLink :to="`/projects/${p.slug}`">{{ p.title }}</NuxtLink>
          </h3>
        </div>
        <p class="lbl">{{ p.location }} — {{ p.year }}</p>
      </div>
    </article>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: clamp(2rem, 3vw, 3rem) clamp(1.4rem, 2.6vw, 2.6rem);
  align-items: start;
}
.card {
  position: relative;
}
.card:nth-child(6n + 1) {
  grid-column: 1 / 8;
}
.card:nth-child(6n + 2) {
  grid-column: 9 / 13;
  margin-top: 22%;
}
.card:nth-child(6n + 3) {
  grid-column: 1 / 6;
}
.card:nth-child(6n + 4) {
  grid-column: 7 / 13;
  margin-top: 12%;
}
.card:nth-child(6n + 5) {
  grid-column: 1 / 8;
  margin-top: 8%;
}
.card:nth-child(6n + 6) {
  grid-column: 9 / 13;
  margin-top: 30%;
}
.card:nth-child(6n + 1) .ph,
.card:nth-child(6n + 5) .ph {
  aspect-ratio: 16 / 11;
}
.card:nth-child(6n + 2) .ph,
.card:nth-child(6n + 6) .ph {
  aspect-ratio: 3 / 4;
}
.card:nth-child(6n + 3) .ph {
  aspect-ratio: 4 / 5;
}
.card:nth-child(6n + 4) .ph {
  aspect-ratio: 16 / 10;
}
.card:hover img {
  transform: scale(1.055);
}
.meta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  margin-top: 1.1rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--line);
}
.title {
  font-size: clamp(1.3rem, 1.8vw, 1.7rem);
}
.title a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
}

@media (max-width: 820px) {
  .card:nth-child(odd) {
    grid-column: 1 / 9;
    margin-top: 0;
  }
  .card:nth-child(even) {
    grid-column: 3 / 13;
    margin-top: 0;
  }
}
@media (max-width: 560px) {
  .card:nth-child(n) {
    grid-column: 1 / -1;
  }
}
</style>
