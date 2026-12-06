<script setup lang="ts">
const principles = [
  {
    title: "Material Honesty",
    text: "We let materials be what they are — stone as stone, oak as oak — and choose them for how they will age, not how they photograph on day one.",
  },
  {
    title: "Light as Architecture",
    text: "Daylight is the first material we design with and the last one we compromise. Every project begins with a full-year sun study, not a floor plan.",
  },
  {
    title: "Human Perspective",
    text: "Buildings are made for bodies, habits and mornings. We design for how people actually live — and measure success by how quietly a room is used.",
  },
];
</script>

<template>
  <section class="sec s-ivory">
    <div class="wrap">
      <SectionHead number="03" label="Philosophy"
        >Less noise. <em>More meaning.</em></SectionHead
      >
      <div v-for="(p, i) in principles" :key="p.title" class="row">
        <span class="lbl"
          ><b>0{{ i + 1 }}</b></span
        >
        <h3 class="dsp">{{ p.title }}</h3>
        <p class="body-txt">{{ p.text }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: 80px 1fr 1.2fr;
  align-items: baseline;
  gap: 2rem;
  padding-block: clamp(1.8rem, 3vw, 2.8rem);
  border-top: 1px solid var(--line);
}
h3 {
  font-size: clamp(1.6rem, 2.6vw, 2.4rem);
}
.body-txt {
  max-width: 46ch;
}
@media (max-width: 820px) {
  .row {
    grid-template-columns: 44px 1fr;
    gap: 1rem;
  }
  .row .body-txt {
    grid-column: 2;
  }
}
</style>
