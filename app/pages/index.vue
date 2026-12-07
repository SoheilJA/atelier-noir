<script setup lang="ts">
useSeo({
  title: "Architecture & Spatial Design Studio, Copenhagen",
  home: true,
  path: "/",
  description:
    "ATELIER NOIR is an independent architecture and spatial design studio in Copenhagen, creating considered homes, hotels, cultural spaces and interiors.",
});
</script>

<template>
  <div>
    <section class="hero s-black">
      <div class="ph bg" data-parallax>
        <AppImage name="hero" alt="" priority />
      </div>
      <div class="wrap content">
        <p class="lbl light">
          ( Atelier Noir ) — Architecture &amp; Spatial Design
        </p>
        <div class="row">
          <div>
            <h1 class="dsp h-hero">
              Spaces that move <br /><em>beyond</em> architecture.
            </h1>
            <p class="sub">
              We shape environments where material, light, and human experience
              converge.
            </p>
          </div>
          <div class="actions">
            <NuxtLink to="/projects" class="btn btn-solid"
              >Explore Our Work <span aria-hidden="true">→</span></NuxtLink
            >
            <NuxtLink to="/studio" class="tlk">Discover the Studio</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="sec s-ivory">
      <div class="wrap intro">
        <div class="text">
          <p class="lbl"><b>( 01 )</b> — The Studio</p>
          <h2 class="dsp h-sec">
            Architecture is not simply what we build. It is what people
            <em>experience.</em>
          </h2>
          <p class="body-txt">
            Founded in Copenhagen in 2013, ATELIER NOIR is an independent
            practice working across architecture, interiors, hospitality and
            spatial strategy. We work slowly and deliberately, with a small
            number of clients each year — private owners, hospitality groups and
            cultural institutions who share our belief that a space should be
            felt before it is explained.
          </p>
          <NuxtLink to="/studio" class="tlk more">About the Studio</NuxtLink>
        </div>
        <div class="ph main-img">
          <AppImage
            name="intro"
            alt="Looking up through a concrete atrium toward the sky"
            sizes="(max-width: 820px) 80vw, 40vw"
          />
        </div>
        <figure class="detail">
          <div class="ph">
            <AppImage
              name="intro-detail"
              alt="Logs and flowers arranged against a dark stone wall"
              sizes="(max-width: 560px) 100vw, 30vw"
            />
          </div>
          <figcaption class="lbl">
            <b>Fig. 01</b> — Logs and flowers against a stone wall
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="sec s-dark">
      <div class="wrap">
        <div class="head">
          <div>
            <p class="lbl"><b>( 02 )</b> — Selected Work</p>
            <h2 class="dsp h-sec">Built with <em>intent.</em></h2>
          </div>
          <NuxtLink to="/projects" class="tlk">Explore All Projects</NuxtLink>
        </div>
        <ProjectGrid :items="projects" />
      </div>
    </section>
    <HomePhilosophy />

    <section class="sec s-black">
      <div class="wrap">
        <SectionHead
          number="04"
          label="Expertise"
          to="/services"
          link-text="All Services"
        >
          Five disciplines, <em>one sensibility.</em>
        </SectionHead>
        <ServiceList />
      </div>
    </section>

    <HomeStatement />

    <section class="sec s-ivory">
      <div class="wrap">
        <SectionHead
          number="05"
          label="Journal"
          to="/journal"
          link-text="Visit the Journal"
        >
          Notes on space, material, <em>and the way we live.</em>
        </SectionHead>
        <ArticleGrid :items="articles" />
      </div>
    </section>

    <HomeFacts />
    <CtaBand />
  </div>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 100svh;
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
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 3rem;
  padding-top: 120px;
  padding-bottom: clamp(2.4rem, 5vh, 4.4rem);
}
.light {
  color: var(--ivory);
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 3rem;
}
.sub {
  max-width: 34ch;
  margin-top: 1.5rem;
  font-weight: 300;
}
.actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
  flex: none;
}

.intro {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: clamp(1.4rem, 2.6vw, 2.8rem);
  align-items: start;
}
.text {
  grid-column: 1 / 8;
}
.text h2 {
  max-width: 14ch;
  margin: 1.6rem 0 2.2rem;
}
.more {
  margin-top: 2.4rem;
}
.main-img {
  grid-column: 8 / 13;
  aspect-ratio: 4 / 5;
}
.detail {
  grid-column: 2 / 6;
  margin-top: -14%;
  position: relative;
  z-index: 1;
}
.detail .ph {
  width: 78%;
  aspect-ratio: 4 / 3;
}
.detail figcaption {
  margin-top: 0.9rem;
}

.head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2.5rem;
  margin-bottom: clamp(2.6rem, 5vw, 4.6rem);
}
.head h2 {
  margin-top: 1.3rem;
}

@media (max-width: 820px) {
  .row {
    flex-direction: column;
    align-items: flex-start;
    gap: 2rem;
  }
  .text {
    grid-column: 1 / -1;
  }
  .main-img {
    grid-column: 3 / 13;
  }
  .detail {
    grid-column: 1 / 9;
    margin-top: -10%;
  }
}
@media (max-width: 560px) {
  .detail {
    grid-column: 1 / -1;
    margin-top: 0;
  }
  .detail .ph {
    width: 100%;
  }
}
</style>
