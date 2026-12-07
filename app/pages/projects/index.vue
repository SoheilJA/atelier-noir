<script setup lang="ts">
const filters = [
  { value: "all", label: "All Projects" },
  { value: "residential", label: "Residential" },
  { value: "hospitality", label: "Hospitality" },
  { value: "commercial", label: "Commercial" },
  { value: "cultural", label: "Cultural" },
  { value: "interior", label: "Interior" },
];
const active = ref("all");
const visible = computed(() =>
  active.value === "all"
    ? projects
    : projects.filter((p) => p.tags.includes(active.value)),
);

useSeo({
  title: "Work",
  path: "/projects",
  description:
    "Explore selected residential, hospitality, cultural and interior projects by ATELIER NOIR, a Copenhagen architecture studio working with light and material.",
});
</script>

<template>
  <div>
    <PageHero image="projects-hero">
      <h1 class="dsp h-page">
        Selected work. <br /><em>Thoughtfully considered.</em>
      </h1>
      <p class="lead">
        Buildings and interiors, each one argued into existence. We do not show
        projects we would not build again.
      </p>
    </PageHero>

    <section class="sec s-dark">
      <div class="wrap">
        <h2 class="sr-only">Project list</h2>
        <div class="filters" role="group" aria-label="Filter projects">
          <button
            v-for="f in filters"
            :key="f.value"
            type="button"
            class="filter"
            :aria-pressed="active === f.value"
            @click="active = f.value"
          >
            {{ f.label }}
          </button>
          <p class="lbl count" aria-live="polite">
            {{ visible.length }}
            {{ visible.length === 1 ? "project" : "projects" }}
          </p>
        </div>
        <ProjectGrid :items="visible" />
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
h1 {
  margin-bottom: 1.6rem;
}
.filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
  margin-bottom: clamp(2.4rem, 4vw, 4rem);
}
.filter {
  min-height: 44px;
  padding: 0.65rem 1.1rem;
  border: 1px solid var(--line);
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--stone);
}
.filter:hover {
  border-color: var(--stone);
}
.filter[aria-pressed="true"] {
  background: var(--ivory);
  border-color: var(--ivory);
  color: var(--ink);
}
.count {
  margin-left: auto;
}
</style>
