<template>
  <nav class="cats" aria-label="Journal categories">
    <NuxtLink to="/journal">All</NuxtLink>
    <NuxtLink
      v-for="c in categories"
      :key="c.slug"
      :to="`/journal/category/${c.slug}`"
      >{{ c.title }}</NuxtLink
    >
  </nav>
</template>

<style scoped>
.cats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: clamp(2.4rem, 4vw, 3.6rem);
}
a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding-inline: 1.1rem;
  border: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--stone);
}
a:hover {
  border-color: var(--stone);
}
a[aria-current="page"] {
  background: var(--ivory);
  border-color: var(--ivory);
  color: var(--ink);
}
</style>
