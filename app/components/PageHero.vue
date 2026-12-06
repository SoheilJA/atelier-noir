<script setup lang="ts">
defineProps<{ image: string; alt?: string }>();
</script>

<template>
  <section class="phero s-black">
    <div class="ph bg" data-parallax>
      <AppImage :name="image" :alt="alt ?? ''" priority />
    </div>
    <div class="wrap content"><slot /></div>
  </section>
</template>

<style scoped>
.phero {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 72svh;
  padding-top: 130px;
  overflow: hidden;
}
.bg { position: absolute; inset: -14% 0 0 0; will-change: transform; }
.bg::after {
  content: "";
  position: absolute;
  inset: 0;
  background: rgb(16 16 15 / 0.62);
}
.content {
  position: relative;
  z-index: 1;
  width: 100%;
  padding-bottom: clamp(2.4rem, 5vh, 4rem);
  --muted: var(--ivory);
  --accent: var(--ivory);
}
</style>
