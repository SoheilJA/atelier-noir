<script setup lang="ts">
defineProps<{ steps: { title: string; text: string }[] }>();
</script>

<template>
  <ol class="steps">
    <li v-for="(s, i) in steps" :key="s.title">
      <span class="lbl"
        ><b>0{{ i + 1 }}</b></span
      >
      <h3 class="dsp">{{ s.title }}</h3>
      <p>{{ s.text }}</p>
    </li>
  </ol>
</template>

<style scoped>
.steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  list-style: none;
}
li {
  padding-top: 1.4rem;
  border-top: 1px solid var(--line);
}
h3 {
  margin-block: 0.7rem 0.6rem;
  font-size: 1.5rem;
}
p {
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--muted);
}
@media (max-width: 1024px) {
  .steps {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 560px) {
  .steps {
    grid-template-columns: 1fr;
  }
}
</style>
