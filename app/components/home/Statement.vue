<template>
  <section class="state s-black">
    <div class="ph bg"><AppImage name="statement" alt="" /></div>
    <blockquote class="dsp">
      “We believe the most powerful spaces are not the ones that demand
      attention, but the ones that <em>stay with us.</em>”
    </blockquote>
  </section>
</template>

<style scoped>
.state {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 78vh;
  padding: 5rem var(--gut);
  overflow: hidden;
}
.bg {
  position: absolute;
  inset: 0;
}
.bg::after {
  content: "";
  position: absolute;
  inset: 0;
  background: rgb(16 16 15 / 0.6);
}
blockquote {
  position: relative;
  z-index: 1;
  max-width: 22ch;
  font-size: clamp(1.7rem, 3.6vw, 3.4rem);
  line-height: 1.2;
  text-align: center;
}
</style>
