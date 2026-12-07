<script setup lang="ts">
const steps = [
  {
    title: "Observe",
    text: "Site, client, climate, constraint — understood before anything is drawn.",
  },
  {
    title: "Imagine",
    text: "Directions built as models, argued on evidence, chosen together.",
  },
  {
    title: "Refine",
    text: "Every scale developed at once, from massing to the sound of a closing door.",
  },
  {
    title: "Realise",
    text: "On site until the end, protecting the drawn project into built fact.",
  },
];
const clients = [
  {
    title: "Private clients",
    text: "Families and individuals building or transforming a home — typically our longest collaborations, measured in years and lived in daily.",
  },
  {
    title: "Hospitality groups",
    text: "Owners and operators of hotels, resorts and restaurants who treat their buildings as the product itself, not its container.",
  },
  {
    title: "Developers",
    text: "A small number of developers who want architecture to lead the pro forma — and who accept that we will argue with the spreadsheet.",
  },
  {
    title: "Cultural institutions",
    text: "Foundations, galleries and institutions whose buildings must hold both a collection and a public trust.",
  },
];

useSeo({
  title: "Expertise",
  path: "/services",
  description:
    "Explore architecture, interiors, hospitality design, spatial strategy and creative direction at ATELIER NOIR, a considered design practice in Copenhagen.",
});
</script>

<template>
  <div>
    <PageHero image="statement">
      <h1 class="dsp h-page">
        From first principles to <em>finished spaces.</em>
      </h1>
      <p class="lead">
        Five disciplines, practised as one. Engaged separately or together,
        every service runs on the same method — observe, imagine, refine,
        realise.
      </p>
    </PageHero>

    <section class="sec s-dark">
      <div class="wrap">
        <SectionHead number="01" label="Disciplines"
          >What we <em>do.</em></SectionHead
        >
        <ServiceList />
      </div>
    </section>

    <section class="sec s-ivory">
      <div class="wrap">
        <SectionHead number="02" label="Process"
          >How we <em>work.</em></SectionHead
        >
        <ProcessSteps :steps="steps" />
      </div>
    </section>

    <section class="sec s-dark">
      <div class="wrap">
        <SectionHead number="03" label="Clients"
          >Who we <em>work with.</em></SectionHead
        >
        <div class="clients">
          <div v-for="c in clients" :key="c.title">
            <h3 class="dsp">{{ c.title }}</h3>
            <p class="body-txt">{{ c.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
h1 {
  margin-bottom: 1.6rem;
}
.clients {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.4rem;
}
h3 {
  margin-bottom: 1rem;
  font-size: 1.4rem;
}
@media (max-width: 560px) {
  .clients {
    grid-template-columns: 1fr;
  }
}
</style>
