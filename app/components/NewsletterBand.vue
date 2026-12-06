<template>
  <section class="sec s-ivory">
    <div class="wrap band">
      <div>
        <p class="lbl"><b>( ✳ )</b> — Newsletter</p>
        <h2 class="dsp h-sec">One letter a month. <em>Worth opening.</em></h2>
        <p class="body-txt">New articles, project notes and material research. No launches, no noise.</p>
      </div>
      <div class="form"><NewsletterForm /></div>
    </div>
  </section>
</template>

<style scoped>
.band { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 3rem; }
h2 { margin-block: 1.3rem 2rem; }
.body-txt { max-width: 40ch; }
.form { flex: 1; min-width: 280px; max-width: 560px; }
</style>