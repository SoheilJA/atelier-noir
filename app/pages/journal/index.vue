<script setup lang="ts">
const [featured, ...rest] = articles;

useSeo({
  title: "Journal",
  path: "/journal",
  description:
    "Read essays, research and studio notes from ATELIER NOIR on architecture, materials, daylight and the thoughtful details that shape the spaces we inhabit.",
});
</script>

<template>
  <div>
    <PageHero image="journal-light">
      <h1 class="dsp h-page">
        Notes on space, material, <em>and the way we live.</em>
      </h1>
      <p class="lead">
        Research, arguments and dispatches, written by the people who design the
        buildings.
      </p>
    </PageHero>

    <section class="sec s-dark">
      <div class="wrap">
        <h2 class="sr-only">Articles</h2>
        <CategoryNav />

        <article v-if="featured" class="featured">
          <div class="ph">
            <AppImage
              :name="featured.image"
              :alt="featured.imageAlt"
              sizes="(max-width: 820px) 100vw, 55vw"
            />
          </div>
          <div>
            <p class="lbl">
              <b>Featured · {{ featured.category }}</b> ·
              <time :datetime="featured.date">{{
                formatDate(featured.date)
              }}</time>
            </p>
            <h3 class="dsp">
              <NuxtLink :to="`/journal/${featured.slug}`">{{
                featured.title
              }}</NuxtLink>
            </h3>
            <p class="body-txt">{{ featured.excerpt }}</p>
            <p class="lbl">{{ featured.minutes }} min read</p>
          </div>
        </article>

        <ArticleGrid :items="rest" />
      </div>
    </section>
    <NewsletterBand />
  </div>
</template>

<style scoped>
h1 {
  margin-bottom: 1.6rem;
}
.featured {
  position: relative;
  display: grid;
  grid-template-columns: 7fr 5fr;
  align-items: end;
  gap: clamp(1.6rem, 3vw, 3rem);
  margin-bottom: clamp(2.6rem, 4vw, 4rem);
}
.featured .ph {
  aspect-ratio: 16 / 10;
}
h3 {
  margin-block: 0.9rem;
  font-size: clamp(1.8rem, 3vw, 2.8rem);
  line-height: 1.1;
}
h3 a::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
}
.featured:hover h3 {
  color: var(--accent);
}
.featured .body-txt {
  margin-bottom: 1rem;
}
@media (max-width: 820px) {
  .featured {
    grid-template-columns: 1fr;
  }
}
</style>
