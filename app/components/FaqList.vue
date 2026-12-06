<script setup lang="ts">
defineProps<{ items: { question: string; answer: string }[] }>();
</script>

<template>
  <div class="faq">
    <details v-for="item in items" :key="item.question">
      <summary class="dsp">{{ item.question }}</summary>
      <p class="body-txt">{{ item.answer }}</p>
    </details>
  </div>
</template>

<style scoped>
.faq {
  max-width: 860px;
  border-top: 1px solid var(--line);
}
details {
  border-bottom: 1px solid var(--line);
}
summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  padding-block: 1.5rem;
  font-size: clamp(1.15rem, 1.8vw, 1.5rem);
  line-height: 1.25;
  list-style: none;
  cursor: pointer;
}
summary::-webkit-details-marker {
  display: none;
}
summary::after {
  content: "+";
  color: var(--accent);
}
details[open] summary::after {
  content: "−";
}
p {
  padding-bottom: 1.6rem;
}
</style>
