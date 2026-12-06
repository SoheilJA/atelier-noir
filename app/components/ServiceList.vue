<template>
  <ul class="list">
    <li v-for="(s, i) in services" :key="s.slug">
      <NuxtLink :to="`/services/${s.slug}`" class="row">
        <span class="lbl"
          ><b>0{{ i + 1 }}</b></span
        >
        <h3 class="dsp">{{ s.title }}</h3>
        <p>{{ s.short }}</p>
        <span class="arrow" aria-hidden="true">→</span>
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.list {
  border-bottom: 1px solid var(--line);
}
.row {
  display: grid;
  grid-template-columns: 70px 1.1fr 1fr auto;
  align-items: center;
  gap: 2rem;
  padding-block: clamp(1.6rem, 2.6vw, 2.4rem);
  border-top: 1px solid var(--line);
  transition: padding-left 0.5s var(--ease);
}
.row:hover {
  padding-left: 1.4rem;
}
h3 {
  font-size: clamp(1.7rem, 3.2vw, 2.9rem);
}
.row:hover h3 {
  color: var(--accent);
}
p {
  max-width: 40ch;
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--muted);
}
.arrow {
  font-size: 1.4rem;
  color: var(--muted);
}
@media (max-width: 820px) {
  .row {
    grid-template-columns: 44px 1fr auto;
    gap: 1rem;
  }
  p {
    display: none;
  }
}
</style>
