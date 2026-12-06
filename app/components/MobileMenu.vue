<script setup lang="ts">
const route = useRoute();
const dialog = useTemplateRef("dialog");

const open = () => dialog.value?.showModal();
const close = () => dialog.value?.close();

watch(() => route.fullPath, close);

onMounted(() => {
  const desktop = window.matchMedia("(min-width: 1025px)");
  desktop.addEventListener("change", close);
  onBeforeUnmount(() => desktop.removeEventListener("change", close));
});

defineExpose({ open });
</script>

<template>
  <dialog ref="dialog" class="menu" aria-label="Menu" data-lenis-prevent >
    <div class="top">
      <span class="brand">ATELIER <span>NOIR</span></span>
      <button type="button" class="tlk" @click="close">Close</button>
    </div>

    <nav aria-label="Mobile">
      <NuxtLink
        v-for="(item, i) in mainNav"
        :key="item.to"
        :to="item.to"
        class="item"
        @click="close"
      >
        <span class="lbl" aria-hidden="true">0{{ i + 1 }}</span>
        {{ item.label }}
      </NuxtLink>
    </nav>

    <div>
      <p class="lbl">Enquiries</p>
      <a class="tlk" :href="`mailto:${site.email}`">{{ site.email }}</a>
    </div>
  </dialog>
</template>

<style scoped>
.menu {
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  padding: 24px var(--gut) 44px;
  border: 0;
  background: var(--black);
  color: var(--ivory);
  overflow-y: auto;
}
.menu[open] {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  animation: reveal 0.6s var(--ease);
}
.top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.item {
  display: flex;
  align-items: baseline;
  gap: 1.1rem;
  padding-block: 0.45rem;
  font-family: var(--font-serif);
  font-size: clamp(2.2rem, 8vw, 3.4rem);
  border-bottom: 1px solid rgb(233 229 220 / 0.09);
}
.item:hover,
.item.router-link-active {
  color: var(--accent);
}
@keyframes reveal {
  from {
    clip-path: inset(0 0 100% 0);
  }
  to {
    clip-path: inset(0);
  }
}
</style>
