<script setup lang="ts">
const visible = ref(true);
const leaving = ref(false);
const progress = ref(0);

onMounted(() => {
  const root = document.documentElement;
  if (!root.classList.contains("pre")) {
    visible.value = false;
    return;
  }

  const duration = 1400;
  const start = performance.now();

  const leave = () => {
    leaving.value = true;
    root.dataset.ready = "1";
    window.dispatchEvent(new Event("an:ready"));
    try {
      sessionStorage.setItem("an-pre", "1");
    } catch {}
    setTimeout(() => {
      root.classList.remove("pre");
      visible.value = false;
    }, 900);
  };

  const tick = (now: number) => {
    const t = Math.min((now - start) / duration, 1);
    progress.value = Math.round(
      (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2) * 100,
    );
    if (t < 1) requestAnimationFrame(tick);
    else leave();
  };
  requestAnimationFrame(tick);
});
</script>

<template>
  <div v-if="visible" class="preloader" :class="{ leaving }" aria-hidden="true">
    <div class="top">
      <span class="brand">ATELIER <span>NOIR</span></span>
      <span class="lbl">Est. 2013 — Copenhagen</span>
    </div>
    <div>
      <div class="bar">
        <i :style="{ transform: `scaleX(${progress / 100})` }" />
      </div>
      <div class="bottom">
        <span class="lbl">Preparing the studio</span>
        <span class="num">{{ progress }}%</span>
      </div>
    </div>
  </div>
</template>

<style>
.preloader {
  position: fixed;
  inset: 0;
  z-index: 300;
  display: none;
  flex-direction: column;
  justify-content: space-between;
  padding: 28px var(--gut);
  background: var(--black);
  color: var(--ivory);
  transition: transform 0.85s var(--ease);
}
html.pre .preloader {
  display: flex;
  animation: pre-fallback 0s 6s forwards;
}
html.pre {
  overflow: hidden;
  animation: pre-unlock 0s 6s forwards;
}
.preloader.leaving {
  transform: translateY(-100%);
}
.preloader .top,
.preloader .bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}
.preloader .bar {
  position: relative;
  height: 1px;
  margin-bottom: 1rem;
  background: rgb(233 229 220 / 0.12);
}
.preloader .bar i {
  position: absolute;
  inset: 0;
  background: var(--copper);
  transform-origin: left;
  transform: scaleX(0);
}
.preloader .num {
  font-family: var(--font-serif);
  font-size: clamp(3rem, 7vw, 5.4rem);
  font-style: italic;
  line-height: 1;
}
@keyframes pre-fallback {
  to {
    visibility: hidden;
  }
}
@keyframes pre-unlock {
  to {
    overflow: visible;
  }
}
</style>
