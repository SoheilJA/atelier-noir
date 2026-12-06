<script setup lang="ts">
const route = useRoute();
const menu = useTemplateRef("menu");
const scrolled = ref(false);

const isActive = (to: string) =>
  route.path === to || route.path.startsWith(`${to}/`);
const onScroll = () => (scrolled.value = window.scrollY > 40);

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));
</script>

<template>
  <header class="hd" :class="{ scrolled }">
    <NuxtLink to="/" class="brand">ATELIER <span>NOIR</span></NuxtLink>

    <nav class="nav" aria-label="Main">
      <NuxtLink
        v-for="item in mainNav"
        :key="item.to"
        :to="item.to"
        :class="{ on: isActive(item.to) }"
      >
        {{ item.label }}
      </NuxtLink>
    </nav>

    <NuxtLink to="/contact" class="cta">Start a Project</NuxtLink>

    <button
      type="button"
      class="burger"
      aria-label="Open menu"
      aria-haspopup="dialog"
      @click="menu?.open()"
    >
      <span /><span />
    </button>
  </header>

  <MobileMenu ref="menu" />
</template>

<style scoped>
.hd {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 90;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px var(--gut);
  background: rgb(16 16 15 / 0.8);
  border-bottom: 1px solid transparent;
  transition:
    padding 0.5s,
    background-color 0.5s,
    border-color 0.5s;
}
.hd.scrolled {
  padding-block: 13px;
  background: rgb(16 16 15 / 0.9);
  backdrop-filter: blur(16px);
  border-color: rgb(233 229 220 / 0.08);
}
.nav {
  display: flex;
  gap: clamp(1.2rem, 2.4vw, 2.6rem);
}
.nav a,
.cta {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
.nav a {
  padding-block: 6px;
  color: var(--stone);
  border-bottom: 1px solid transparent;
  transition:
    color 0.3s,
    border-color 0.3s;
}
.nav a:hover {
  color: var(--ivory);
}
.nav a.on {
  color: var(--ivory);
  border-color: var(--copper);
}
.cta {
  padding: 0.7rem 1.2rem;
  border: 1px solid rgb(233 229 220 / 0.3);
  transition: 0.4s;
}
.cta:hover {
  background: #c0825f;
  border-color: #c0825f;
  color: var(--black);
}
.burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 7px;
  width: 44px;
  height: 44px;
}
.burger span {
  display: block;
  width: 30px;
  height: 1px;
  margin-inline: auto;
  background: var(--ivory);
}

@media (max-width: 1024px) {
  .nav,
  .cta {
    display: none;
  }
  .burger {
    display: flex;
  }
}
</style>
