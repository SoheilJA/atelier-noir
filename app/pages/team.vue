<script setup lang="ts">
useSeo({
  title: "Team",
  path: "/team",
  description:
    "Meet the architects, interior designers and researchers at ATELIER NOIR in Copenhagen, united by a careful approach to materials, light and everyday life.",
});
</script>

<template>
  <div>
    <PageHero image="studio-story">
      <p class="lbl"><b>( 01 )</b> — Team</p>
      <h1 class="dsp h-page">The people behind <em>the rooms.</em></h1>
    </PageHero>

    <section class="sec s-ivory">
      <div class="wrap">
        <div class="intro">
          <h2 class="dsp title">Good work begins with good people.</h2>
          <div>
            <p class="body-txt para">
              ATELIER NOIR is fourteen architects, interior architects and
              researchers who share a building, a sample library and a weekly
              argument. We hire slowly and people stay, because the best spatial
              work comes from teams who have finished arguing about the basics
              and can spend their disagreement on the things that matter.
            </p>
            <p class="body-txt para">
              Collaboration here is not a value on a wall. It is a schedule:
              every project is reviewed by the whole studio every Friday, every
              material board is defended in front of peers, and no detail is too
              small for two sets of eyes.
            </p>
          </div>
        </div>
        <h2 class="sr-only">Leadership</h2>
        <TeamGrid />
      </div>
    </section>

    <section class="sec s-dark">
      <div class="wrap join">
        <div>
          <p class="lbl"><b>( 02 )</b> — Join Us</p>
          <h2 class="dsp h-sec">
            We are always looking for the <em>right</em> people.
          </h2>
          <p class="body-txt">
            Even when there is no opening listed, a strong portfolio gets a
            reply — usually within a week.
          </p>
        </div>
        <NuxtLink to="/careers" class="btn btn-solid"
          >Open Positions <span aria-hidden="true">→</span></NuxtLink
        >
      </div>
    </section>
  </div>
</template>

<style scoped>
.intro {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(1.6rem, 3vw, 3rem);
  margin-bottom: var(--sec);
}
.title {
  font-size: clamp(1.7rem, 2.6vw, 2.4rem);
}
.para {
  margin-bottom: 1.6rem;
}
.join {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 3rem;
}
.join h2 {
  margin-block: 1.3rem 2rem;
}
.join .body-txt {
  max-width: 44ch;
}
h1 {
  margin-top: 1.4rem;
}
@media (max-width: 820px) {
  .intro {
    grid-template-columns: 1fr;
  }
}
</style>
