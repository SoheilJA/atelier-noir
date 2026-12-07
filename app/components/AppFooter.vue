<script setup lang="ts">
const year = new Date().getFullYear();

const columns = [
  { title: "Studio", links: studioLinks },
  { title: "Expertise", links: serviceLinks },
  { title: "Selected Work", links: projectLinks },
];

function toTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
}
</script>

<template>
  <footer class="ft s-black">
    <div class="wrap">
      <div class="ft-cta">
        <div>
          <p class="lbl"><b>( ✳ )</b> — Next Project</p>
          <h2 class="dsp">Let's make something <em>meaningful.</em></h2>
        </div>
        <NuxtLink to="/contact" class="btn btn-ghost"
          >Start a Project <span aria-hidden="true">→</span></NuxtLink
        >
      </div>

      <div class="grid">
        <div>
          <p class="brand">ATELIER <span>NOIR</span></p>
          <p class="text">
            An independent architecture and spatial design studio in Copenhagen,
            working internationally since 2013.
          </p>
        </div>

        <nav v-for="col in columns" :key="col.title" :aria-label="col.title">
          <h2 class="lbl title">{{ col.title }}</h2>
          <ul class="links">
            <li v-for="link in col.links" :key="link.to">
              <NuxtLink :to="link.to">{{ link.label }}</NuxtLink>
            </li>
          </ul>
        </nav>

        <div>
          <h2 class="lbl title">Contact</h2>
          <address class="text">{{ site.street }}<br />{{ site.city }}</address>
          <p class="links">
            <a :href="`mailto:${site.email}`">{{ site.email }}</a>
          </p>
        </div>
      </div>

      <div class="bar">
        <p class="lbl">© {{ year }} {{ site.legalName }}</p>
        <p class="credit">
          Digital partner
          <a
            href="https://pixoria.ir"
            target="_blank"
            rel="noopener"
            class="tlk"
            >Pixoria</a
          >
        </p>
        <div class="legal">
          <NuxtLink to="/privacy" class="tlk">Privacy</NuxtLink>
          <NuxtLink to="/terms" class="tlk">Terms</NuxtLink>
          <button type="button" class="tlk" @click="toTop">
            Back to Top ↑
          </button>
        </div>
      </div>
    </div>

    <p class="word" data-reveal="letters" aria-hidden="true">ATELIER NOIR</p>
  </footer>
</template>

<style scoped>
.ft {
  padding-top: var(--sec);
  overflow: hidden;
}
.ft-cta {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2rem;
  padding-bottom: clamp(3rem, 6vw, 5.5rem);
  border-bottom: 1px solid var(--line);
}
.ft-cta h2 {
  max-width: 14ch;
  margin-top: 1.4rem;
  font-size: clamp(2.5rem, 6.4vw, 6.2rem);
}
.grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr 1.3fr;
  gap: 2.4rem;
  padding-block: clamp(2.6rem, 4vw, 4rem);
}
.title {
  margin-bottom: 1.2rem;
}
.text {
  max-width: 30ch;
  font-size: 0.9rem;
  font-style: normal;
  font-weight: 300;
  color: var(--stone);
}
.brand + .text {
  margin-top: 1.2rem;
}
.links {
  font-size: 0.9rem;
  color: var(--stone);
}
.links a {
  display: inline-block;
  padding-block: 0.25rem;
  overflow-wrap: anywhere;
}
.links a:hover {
  color: var(--accent);
}
.bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1.4rem;
  padding-block: 1.4rem;
  border-top: 1px solid var(--line);
}
.legal {
  display: flex;
  flex-wrap: wrap;
  gap: 1.6rem;
}
.credit {
  font-size: 0.8rem;
  color: var(--stone);
}
.credit a {
  margin-left: 0.3rem;
  color: inherit;
}
.credit a:hover {
  color: var(--accent);
}
.word {
  margin-block: 1.5rem 2rem;
  overflow: hidden;
  font-size: min(9.4vw, 10rem);
  font-weight: 700;
  letter-spacing: 0.03em;
  line-height: 0.9;
  text-align: center;
  white-space: nowrap;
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
