<template>
  <section class="sec s-ivory">
    <div class="wrap band">
      <div>
        <p class="lbl"><b>( ✳ )</b> — Enquiries</p>
        <h2 class="dsp h-sec">Have a space <em>in mind?</em></h2>
        <p class="body-txt">
          Whether it is a house, a hotel, or a room that has not yet found its
          purpose — we would like to hear about it.
        </p>
      </div>
      <div class="actions">
        <NuxtLink to="/contact" class="btn btn-solid"
          >Start a Project <span aria-hidden="true">→</span></NuxtLink
        >
        <a class="tlk" :href="`mailto:${site.email}`">{{ site.email }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.band {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 3rem;
}
h2 {
  margin: 1.3rem 0 2rem;
}
.body-txt {
  max-width: 44ch;
}
.actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.4rem;
}
</style>
