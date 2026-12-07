<script setup lang="ts">
const route = useRoute();
const service = services.find((s) => s.slug === route.params.slug)!;

if (!service) {
  throw createError({
    statusCode: 404,
    statusMessage: "Service not found",
    fatal: true,
  });
}

const related = projects.filter((p) => service.related.includes(p.slug));

useSeo({
  title: service.title,
  path: `/services/${service.slug}`,
  description: service.seoDescription,
  breadcrumbs: [{ name: "Expertise", path: "/services" }],
});
</script>

<template>
  <div>
    <PageHero :image="related[0]?.image ?? 'statement'">
      <nav class="crumbs lbl" aria-label="Breadcrumb">
        <NuxtLink to="/">Home</NuxtLink> /
        <NuxtLink to="/services">Expertise</NuxtLink> /
        <span aria-current="page">{{ service.title }}</span>
      </nav>
      <h1 class="dsp h-page">{{ service.title }}</h1>
      <p class="lead">{{ service.intro }}</p>
    </PageHero>

    <section class="sec s-ivory">
      <div class="wrap">
        <SectionHead number="01" label="Capabilities"
          >What this practice <em>covers.</em></SectionHead
        >
        <ul class="caps">
          <li v-for="c in service.capabilities" :key="c">{{ c }}</li>
        </ul>
      </div>
    </section>

    <section class="sec s-dark">
      <div class="wrap">
        <SectionHead number="02" label="Method"
          >Four stages, <em>applied.</em></SectionHead
        >
        <ProcessSteps :steps="service.process" />
        <h3 class="lbl sub"><b>Key Deliverables</b></h3>
        <ul class="deliverables">
          <li v-for="d in service.deliverables" :key="d">— {{ d }}</li>
        </ul>
      </div>
    </section>

    <section class="sec s-black">
      <div class="wrap">
        <SectionHead
          number="03"
          label="Related"
          to="/projects"
          link-text="All Projects"
          >Related <em>work.</em></SectionHead
        >
        <ProjectGrid :items="related" />
      </div>
    </section>

    <section class="sec s-ivory">
      <div class="wrap">
        <SectionHead number="04" label="Questions"
          >Asked <em>often.</em></SectionHead
        >
        <FaqList :items="service.faqs" />
      </div>
    </section>

    <CtaBand />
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
  margin-bottom: 1.6rem;
}
.caps {
  border-top: 1px solid var(--line);
}
.caps li {
  padding-block: 1.1rem;
  border-bottom: 1px solid var(--line);
  font-weight: 300;
}
.sub {
  margin-block: 3.6rem 1.2rem;
  padding-top: 2.4rem;
  border-top: 1px solid var(--line);
}
.deliverables {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 0.9rem 2rem;
  font-weight: 300;
  color: var(--body);
}
</style>
