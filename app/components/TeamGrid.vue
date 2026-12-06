<template>
  <ul class="grid">
    <li v-for="m in team" :key="m.name">
      <div class="portrait" aria-hidden="true">{{ initials(m.name) }}</div>
      <h3 class="dsp">{{ m.name }}</h3>
      <p class="lbl role">{{ m.role }}</p>
      <p class="focus">{{ m.focus }}</p>
      <p class="bio">{{ m.bio }}</p>
    </li>
  </ul>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: clamp(2rem, 3.4vw, 3.4rem) clamp(1.4rem, 2.4vw, 2.4rem);
  list-style: none;
}
.portrait {
  display: grid;
  place-items: center;
  aspect-ratio: 3 / 4;
  margin-bottom: 1.1rem;
  background: var(--olive);
  color: var(--stone);
  font-family: var(--font-serif);
  font-size: clamp(3rem, 6vw, 5rem);
  font-style: italic;
}
h3 {
  font-size: 1.45rem;
}
.role {
  margin-block: 0.2rem 0.7rem;
  color: var(--accent);
}
.focus {
  margin-bottom: 0.7rem;
  font-size: 0.9rem;
}
.bio {
  max-width: 38ch;
  font-size: 0.9rem;
  font-weight: 300;
  color: var(--muted);
}
@media (max-width: 1024px) {
  .grid {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 560px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
