<script setup lang="ts">
defineProps<{ title: string; updated: string; sections: { title: string; text: string }[] }>()
</script>

<template>
  <div>
    <section class="head s-black">
      <div class="wrap">
        <p class="lbl"><b>( 01 )</b> — Legal</p>
        <h1 class="dsp h-page">{{ title }}</h1>
        <p class="lbl">Last updated — {{ updated }}</p>
      </div>
    </section>

    <section class="sec s-ivory">
      <div class="wrap cols">
        <nav aria-label="Contents" class="toc">
          <p class="lbl">Contents</p>
          <a v-for="(s, i) in sections" :key="s.title" :href="`#s${i + 1}`" class="tlk">0{{ i + 1 }} — {{ s.title }}</a>
        </nav>
        <div>
          <section v-for="(s, i) in sections" :id="`s${i + 1}`" :key="s.title" class="block">
            <span class="lbl"><b>0{{ i + 1 }}</b></span>
            <h2 class="dsp">{{ s.title }}</h2>
            <p class="body-txt">{{ s.text }}</p>
          </section>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.head { padding-block: 170px 5rem; }
h1 { margin-block: 1.4rem; }
.cols { display: grid; grid-template-columns: 4fr 8fr; gap: clamp(1.6rem, 3vw, 3rem); align-items: start; }
.toc { position: sticky; top: 120px; display: flex; flex-direction: column; align-items: flex-start; gap: 0.7rem; }
.block { padding-block: 2rem; border-top: 1px solid var(--line); scroll-margin-top: 100px; }
h2 { margin-block: 0.6rem 0.8rem; font-size: 1.6rem; }
@media (max-width: 820px) { .cols { grid-template-columns: 1fr; } .toc { position: static; } }
</style>