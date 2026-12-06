<script setup lang="ts">
useSeoMeta({
  title: "FAQ — ATELIER NOIR",
  description:
    "Answers on projects, process, fees and collaboration with ATELIER NOIR, an architecture studio in Copenhagen.",
});
</script>

<template>
  <div>
    <PageHero image="studio-story">
      <p class="lbl"><b>( 01 )</b> — FAQ</p>
      <h1 class="dsp h-page">Questions, <em>answered properly.</em></h1>
      <p class="lead">
        The questions we are asked most often — answered the way we would answer
        them across a table, not in a brochure.
      </p>
    </PageHero>

    <section class="sec s-ivory">
      <div class="wrap">
        <div v-for="(g, i) in faqGroups" :key="g.title" class="group">
          <h2 class="lbl">
            <b>0{{ i + 1 }}</b> — {{ g.title }}
          </h2>
          <FaqList :items="g.items" />
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
h1 {
  max-width: 16ch;
  margin-block: 1.4rem;
}
.group {
  display: grid;
  grid-template-columns: 4fr 8fr;
  gap: clamp(1.6rem, 3vw, 3rem);
  margin-bottom: clamp(2.4rem, 4vw, 4rem);
}
@media (max-width: 820px) {
  .group {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
}
</style>
