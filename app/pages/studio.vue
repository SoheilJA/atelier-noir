<script setup lang="ts">
const beliefs = [
  {
    title: "Context before form",
    text: "A building is an answer, and the site writes the question. We spend the first weeks of every project listening — to ground, climate, neighbours, history — before we draw anything.",
  },
  {
    title: "Material honesty",
    text: "We specify materials for their whole lives, not their first photograph. Stone that weathers, brass that darkens, oak that roughens: a building should age like its owners, character first.",
  },
  {
    title: "Light and atmosphere",
    text: "Daylight is designed before floor area. Orientation, depth of reveal, and the placement of shadow decide whether rooms will live or merely function.",
  },
  {
    title: "Human-centered spaces",
    text: "We design for bodies and habits — the school morning, the late kitchen, the guest who cannot sleep. Comfort that cannot be photographed still counts.",
  },
  {
    title: "Timeless design",
    text: "We aim for buildings that will not need explaining in thirty years. Fashion is what a building wears; we are interested in what it is.",
  },
];
const steps = [
  {
    title: "Observe",
    text: "We read the site and the client before drawing — light, ground, routines, constraints — until the question is fully understood.",
  },
  {
    title: "Imagine",
    text: "Concept directions are built as physical models and tested with the client. We choose together, from evidence, not imagery.",
  },
  {
    title: "Refine",
    text: "The winning scheme is developed across every scale simultaneously — from massing down to how a door will sound when it closes.",
  },
  {
    title: "Realise",
    text: "We stay through procurement and construction, defending the drawn project against the thousand small compromises of building.",
  },
];
const practice = [
  {
    image: "practice-1",
    caption:
      "Wall panels in brick, timber, tile and metal.",
  },
  {
    image: "practice-2",
    caption: "Architectural plan drawings on a wooden table.",
  },
  { image: "practice-3", caption: "Cutaway interior model with stairs and furniture." },
  {
    image: "practice-4",
    caption: "Construction site with scaffolding, formwork and a tower crane.",
  },
];
const facts = [
  ["2013", "Founded in Copenhagen"],
  ["14", "Architects & designers"],
  ["6", "Projects at a time, maximum"],
  ["2", "Research programmes"],
];
const featured = projects.filter((p) =>
  ["obsidian-house", "quiet-hotel", "monolith-gallery"].includes(p.slug),
);

useSeo({
  title: "Studio",
  path: "/studio",
  description:
    "Discover ATELIER NOIR, a Copenhagen architecture studio founded in 2013, and the people, material principles and considered process that shape our work.",
});
</script>

<template>
  <div>
    <PageHero image="studio-hero">
      <p class="lbl"><b>( 01 )</b> — The Studio</p>
      <h1 class="dsp h-page">
        A practice shaped by curiosity, precision, and <em>perspective.</em>
      </h1>
    </PageHero>

    <section class="sec s-ivory">
      <div class="wrap cols">
        <div>
          <p class="lbl"><b>( 02 )</b> — Our Story</p>
          <h2 class="dsp title">The studio began with a refusal.</h2>
        </div>
        <div>
          <p class="body-txt para">
            In 2013, after a decade in large practices where buildings were
            produced faster than they were thought about, Elias Holm rented a
            corner of a disused welding hall in Copenhagen’s harbour district
            and made a rule that still governs the studio: never more than six
            projects at a time.
          </p>
          <p class="body-txt para">
            The rule was not about scale — it was about attention. A project
            that has a team’s full attention gets asked better questions: why
            this window and not that one, why this stone, what will this room
            ask of a person in February. Over a decade later the studio has
            grown to fourteen people and eleven countries, and the rule has not
            moved. When we are full, we say so, and we say when we will be free
            again.
          </p>
          <p class="body-txt para">
            What has changed is reach. Our first decade was Scandinavian houses;
            the second began with a hotel in Kyoto and a gallery in Berlin, and
            taught us that our way of working travels well — because it was
            never a style. It is a method: observe longer than seems reasonable,
            decide slowly, and build exactly what was decided.
          </p>
          <figure>
            <div class="ph wide">
              <AppImage
                name="studio-story"
                alt="Concrete walkways and walls around open courtyards"
                sizes="(max-width: 820px) 100vw, 55vw"
              />
            </div>
            <figcaption class="lbl">Concrete walkways and open courtyards</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="sec s-dark">
      <div class="wrap">
        <SectionHead number="03" label="Philosophy"
          >What we <em>believe.</em></SectionHead
        >
        <div v-for="(b, i) in beliefs" :key="b.title" class="belief">
          <span class="lbl"
            ><b>0{{ i + 1 }}</b></span
          >
          <h3 class="dsp">{{ b.title }}</h3>
          <p class="body-txt">{{ b.text }}</p>
        </div>
      </div>
    </section>

    <section class="sec s-ivory">
      <div class="wrap">
        <SectionHead number="04" label="Approach"
          >Four stages. <em>No shortcuts.</em></SectionHead
        >
        <ProcessSteps :steps="steps" />
      </div>
    </section>

    <section class="sec s-black">
      <div class="wrap">
        <SectionHead number="05" label="In Practice"
          >The studio, <em>at work.</em></SectionHead
        >
        <div class="practice">
          <figure v-for="p in practice" :key="p.image">
            <div class="ph wide">
              <AppImage
                :name="p.image"
                :alt="p.caption"
                sizes="(max-width: 820px) 100vw, 50vw"
              />
            </div>
            <figcaption class="lbl">{{ p.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="sec s-olive">
      <div class="wrap">
        <h2 class="lbl"><b>( 06 )</b> — Studio Facts</h2>
        <dl class="facts">
          <div v-for="[value, label] in facts" :key="label">
            <dt class="lbl">{{ label }}</dt>
<dd class="dsp" :data-count="value">{{ value }}</dd>          </div>
        </dl>
      </div>
    </section>

    <section class="sec s-dark">
      <div class="wrap">
        <SectionHead
          number="07"
          label="Selected Work"
          to="/projects"
          link-text="All Projects"
          >Built with <em>intent.</em></SectionHead
        >
        <ProjectGrid :items="featured" />
      </div>
    </section>

    <section class="sec s-ivory">
      <div class="wrap people">
        <div>
          <p class="lbl"><b>( 08 )</b> — People</p>
          <h2 class="dsp h-sec">Fourteen people. <em>One sensibility.</em></h2>
        </div>
        <div class="actions">
          <NuxtLink to="/team" class="btn btn-solid"
            >Meet the Team <span aria-hidden="true">→</span></NuxtLink
          >
          <NuxtLink to="/careers" class="btn btn-ghost">Careers</NuxtLink>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
h1 {
  max-width: 18ch;
  margin-top: 1.4rem;
}
.cols {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(1.6rem, 3vw, 3rem);
  align-items: start;
}
.title {
  margin-top: 1.4rem;
  font-size: clamp(1.7rem, 2.6vw, 2.4rem);
}
.para {
  margin-bottom: 1.6rem;
}
.wide {
  aspect-ratio: 16 / 11;
}
figcaption {
  margin-top: 0.8rem;
}
.belief {
  display: grid;
  grid-template-columns: 80px 1fr 1.2fr;
  align-items: baseline;
  gap: 2rem;
  padding-block: clamp(1.8rem, 3vw, 2.8rem);
  border-top: 1px solid var(--line);
}
.belief h3 {
  font-size: clamp(1.6rem, 2.6vw, 2.4rem);
}
.practice {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.2rem, 2.4vw, 2.4rem);
}
.facts {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  margin-top: 2rem;
}
.facts > div {
  display: flex;
  flex-direction: column-reverse;
  gap: 0.6rem;
  padding-top: 2rem;
  border-top: 1px solid var(--line);
}
dd {
  font-size: clamp(3rem, 6vw, 5.6rem);
  font-style: italic;
  line-height: 1;
  color: var(--accent);
}
.people {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 3rem;
}
.people h2 {
  margin-top: 1.3rem;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1.4rem;
}
@media (max-width: 820px) {
  .cols,
  .practice {
    grid-template-columns: 1fr;
  }
  .belief {
    grid-template-columns: 44px 1fr;
    gap: 1rem;
  }
  .belief .body-txt {
    grid-column: 2;
  }
  .facts {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
