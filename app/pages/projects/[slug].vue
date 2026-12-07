<script setup lang="ts">
const route = useRoute();
const index = projects.findIndex((p) => p.slug === route.params.slug);
const project = projects[index]!;

if (index === -1) {
  throw createError({
    statusCode: 404,
    statusMessage: "Project not found",
    fatal: true,
  });
}

const related = projects.filter((p) => project.related.includes(p.slug));
const prev = projects[(index - 1 + projects.length) % projects.length]!;
const next = projects[(index + 1) % projects.length]!;
const [lead, ...gallery] = project.gallery;
const lightbox = useTemplateRef("lightbox");

const meta = [
  ["Location", project.location],
  ["Year", project.year],
  ["Area", project.area],
  ["Status", project.status],
];
const specs = [
  ...meta,
  ["Category", project.category],
  ["Program", project.program],
  ["Structure", project.structure],
  ["Duration", project.duration],
  ["Team", project.team],
];

const { url, absoluteUrl } = useSeo({
  title: project.title,
  path: `/projects/${project.slug}`,
  description: project.seoDescription,
  image: { src: `/og/${project.image}.jpg`, alt: `${project.title}, ${project.location}` },
  breadcrumbs: [{ name: "Work", path: "/projects" }],
});
useJsonLd("project", {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": `${url.value}#project`,
  url: url.value,
  name: project.title,
  description: project.brief,
  image: absoluteUrl(`/og/${project.image}.jpg`),
  creator: { "@id": absoluteUrl("/#organization") },
  spatialCoverage: { "@type": "Place", name: project.location },
  genre: project.category,
  temporalCoverage: String(project.year),
  inLanguage: "en-DK",
});
</script>

<template>
  <div>
    <PageHero
      :image="project.image"
      :alt="`${project.title}, ${project.location}`"
    >
      <nav class="crumbs lbl" aria-label="Breadcrumb">
        <NuxtLink to="/">Home</NuxtLink> /
        <NuxtLink to="/projects">Work</NuxtLink> /
        <span aria-current="page">{{ project.title }}</span>
      </nav>
      <p class="lbl">{{ project.category }}</p>
      <h1 class="dsp h-page">{{ project.title }}</h1>
      <p class="lead">{{ project.brief }}</p>
      <dl class="meta">
        <div v-for="[label, value] in meta" :key="label">
          <dt class="lbl">{{ label }}</dt>
          <dd>{{ value }}</dd>
        </div>
      </dl>
    </PageHero>

    <section class="sec s-ivory">
      <div class="wrap cols">
        <div>
          <p class="lbl"><b>( 01 )</b> — Overview</p>
          <h2 class="dsp title">The project, <em>in brief.</em></h2>
          <p class="dsp concept">{{ project.concept }}</p>
        </div>
        <div>
          <p
            v-for="text in project.paragraphs"
            :key="text"
            class="body-txt para"
          >
            {{ text }}
          </p>
          <figure v-if="lead">
            <button type="button" class="shot" @click="lightbox?.open(0)">
              <span class="ph wide"
                ><AppImage
                  :name="lead.image"
                  :alt="lead.caption"
                  sizes="(max-width: 820px) 100vw, 55vw"
              /></span>
              <span class="sr-only">View larger</span>
            </button>
            <figcaption class="lbl">{{ lead.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="sec s-dark">
      <div class="wrap">
        <SectionHead number="02" label="Material Palette"
          >Material <em>palette.</em></SectionHead
        >
        <ul class="materials">
          <li v-for="m in project.materials" :key="m.name">
            <div class="swatch" :style="{ background: m.color }" />
            <p>{{ m.name }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="sec s-black">
      <div class="wrap">
        <SectionHead number="03" label="Gallery"
          >In <em>detail.</em></SectionHead
        >
        <div class="gallery">
          <figure v-for="(g, i) in gallery" :key="g.image">
            <button type="button" class="shot" @click="lightbox?.open(i + 1)">
              <span class="ph wide"
                ><AppImage
                  :name="g.image"
                  :alt="g.caption"
                  sizes="(max-width: 820px) 100vw, 50vw"
              /></span>
              <span class="sr-only">View larger</span>
            </button>
            <figcaption class="lbl">{{ g.caption }}</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="sec s-ivory">
      <div class="wrap">
        <SectionHead number="04" label="Specifications"
          >The <em>facts.</em></SectionHead
        >
        <dl class="specs">
          <div v-for="[label, value] in specs" :key="label">
            <dt class="lbl">{{ label }}</dt>
            <dd>{{ value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="sec s-dark">
      <div class="wrap">
        <SectionHead
          number="05"
          label="Related"
          to="/projects"
          link-text="All Projects"
          >Related <em>work.</em></SectionHead
        >
        <ProjectGrid :items="related" />

        <nav class="pager" aria-label="Project navigation">
          <NuxtLink :to="`/projects/${prev.slug}`">
            <span class="lbl">← Previous</span>
            <span class="dsp">{{ prev.title }}</span>
          </NuxtLink>
          <NuxtLink :to="`/projects/${next.slug}`" class="next">
            <span class="lbl">Next →</span>
            <span class="dsp">{{ next.title }}</span>
          </NuxtLink>
        </nav>
      </div>
    </section>

    <CtaBand />
    <ImageLightbox ref="lightbox" :images="project.gallery" />
  </div>
</template>

<style scoped>
.crumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  margin-bottom: 1.6rem;
}
h1 {
  margin-block: 0.6rem 1.2rem;
}
.meta {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.6rem;
  margin-top: clamp(2.4rem, 4vw, 4rem);
  padding-top: 1.6rem;
  border-top: 1px solid var(--line);
}
.cols {
  display: grid;
  grid-template-columns: 5fr 7fr;
  gap: clamp(1.6rem, 3vw, 3rem);
  align-items: start;
}
.title {
  margin-block: 1rem 2rem;
  font-size: clamp(1.7rem, 2.6vw, 2.4rem);
}
.concept {
  max-width: 28ch;
  font-size: 1.4rem;
  line-height: 1.4;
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
.materials {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.6rem;
}
.swatch {
  aspect-ratio: 4 / 3;
  margin-bottom: 0.8rem;
  border: 1px solid var(--line);
}
.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(1.2rem, 2.4vw, 2.4rem);
}
.specs {
  border-top: 1px solid var(--line);
}
.specs > div {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 1rem;
  padding-block: 1.1rem;
  border-bottom: 1px solid var(--line);
}
.pager {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  margin-top: var(--sec);
  padding-block: 2rem;
  border-block: 1px solid var(--line);
}
.pager a {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.pager .dsp {
  font-size: clamp(1.4rem, 3vw, 2.6rem);
}
.pager a:hover .dsp {
  color: var(--accent);
}
.next {
  align-items: flex-end;
  text-align: right;
}
.shot {
  display: block;
  width: 100%;
  cursor: zoom-in;
}
.shot .ph {
  display: block;
}
.shot:hover img {
  transform: scale(1.04);
}
@media (max-width: 820px) {
  .cols,
  .gallery {
    grid-template-columns: 1fr;
  }
  .meta,
  .materials {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 560px) {
  .specs > div {
    grid-template-columns: 1fr;
    gap: 0.3rem;
  }
  .pager {
    flex-direction: column;
  }
  .next {
    align-items: flex-start;
    text-align: left;
  }
}
</style>
