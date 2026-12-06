<script setup lang="ts">
const facts = [
  { value: new Date().getFullYear() - 2013, label: "Years of Practice" },
  { value: 28, label: "Completed Projects" },
  { value: 11, label: "Countries Reached" },
  { value: services.length, label: "Core Disciplines" },
];
</script>

<template>
  <section class="sec s-dark">
    <div class="wrap">
      <h2 class="lbl"><b>( 06 )</b> — The Studio in Numbers</h2>
      <dl class="facts">
        <div v-for="f in facts" :key="f.label" class="fact">
          <dt class="lbl">{{ f.label }}</dt>
          <dd class="dsp" :data-count="f.value">
            {{ String(f.value).padStart(2, "0") }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.facts {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  margin-top: 2rem;
}
.fact {
  display: flex;
  flex-direction: column-reverse;
  gap: 0.6rem;
  padding-top: 2rem;
  border-top: 1px solid var(--line);
}
dd {
  font-size: clamp(3rem, 6vw, 5.6rem);
  font-style: italic;
  line-height: 1;
  color: var(--accent);
}
@media (max-width: 820px) {
  .facts {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
