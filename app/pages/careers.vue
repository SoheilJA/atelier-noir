<script setup lang="ts">
const jobs = [
  {
    title: "Senior Architect",
    slug: "senior-architect",
    datePosted: "2026-12-07",
    employmentType: "FULL_TIME",
    location: "Copenhagen",
    type: "Full-time — from Q1 2027",
    description:
      "Lead design and delivery on residential and cultural projects, from concept through construction. You will run a project team and represent the studio on site.",
    requirements: [
      "Licensed architect, 8+ years of built work",
      "Strong concept and model-making practice",
      "Experience leading construction phases in Scandinavia or northern Europe",
      "Working proficiency in English; Danish is an advantage",
    ],
  },
  {
    title: "Interior Architect",
    slug: "interior-architect",
    datePosted: "2026-12-07",
    employmentType: "FULL_TIME",
    location: "Copenhagen",
    type: "Full-time",
    description:
      "Develop interior concepts, joinery detailing and material palettes across hospitality and residential projects, working directly with our Creative Director.",
    requirements: [
      "Degree in interior architecture or architecture, 4+ years",
      "Exceptional detailing and material sensibility",
      "Experience seeing interiors through to installation",
      "Portfolio demonstrating built work, not only renders",
    ],
  },
  {
    title: "Architectural Intern",
    slug: "architectural-intern",
    datePosted: "2026-12-07",
    employmentType: "INTERN",
    location: "Copenhagen",
    type: "6 months — paid",
    description:
      "Join a live project team through all stages. You will build models, research materials, and — in the studio tradition — argue honestly at the Friday review.",
    requirements: [
      "Currently enrolled or recently graduated",
      "Hands-on model-making skill",
      "Curiosity about materials and construction",
      "English proficiency",
    ],
  },
];
const perks = [
  "Six weeks holiday, plus studio closure between Christmas and New Year",
  "Annual study trip — recent destinations: Kyoto, Valletta, Oaxaca",
  "Materials budget: every employee may order samples without approval",
  "No unpaid overtime. Ever.",
];

const { url, absoluteUrl } = useSeo({
  title: "Careers",
  path: "/careers",
  description:
    "Explore architecture and interior design careers at ATELIER NOIR in Copenhagen, with open positions, paid internships and a studio culture built on care.",
});
useJsonLd("careers", {
  "@context": "https://schema.org",
  "@graph": jobs.map((job) => ({
    "@type": "JobPosting",
    "@id": `${url.value}#${job.slug}`,
    url: `${url.value}#${job.slug}`,
    title: job.title,
    description: job.description,
    qualifications: job.requirements.join("; "),
    datePosted: job.datePosted,
    employmentType: job.employmentType,
    hiringOrganization: { "@id": absoluteUrl("/#organization") },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: site.street,
        addressLocality: job.location,
        postalCode: "1432",
        addressCountry: "DK",
      },
    },
  })),
});
</script>

<template>
  <div>
    <PageHero image="studio-hero">
      <p class="lbl"><b>( 01 )</b> — Careers</p>
      <h1 class="dsp h-page">Good work begins with <em>good people.</em></h1>
      <p class="lead">
        We hire slowly, argue weekly, and keep people for years. If that sounds
        like a room you would work well in, read on.
      </p>
    </PageHero>

    <section class="sec s-ivory">
      <div class="wrap cols">
        <div>
          <p class="lbl"><b>( 02 )</b> — Culture</p>
          <h2 class="dsp title">How the studio <em>works.</em></h2>
        </div>
        <div>
          <p class="body-txt para">
            Our culture is built on three unglamorous commitments. Work stays in
            working hours — architecture is a practice, not a penance. Every
            voice reviews every project — the Friday review is open, and interns
            have killed details that directors loved. And the studio stays small
            on purpose — fourteen people is large enough for a hotel, small
            enough that nobody is a resource.
          </p>
          <p class="body-txt para">
            We look for people who would rather build a model than win an
            argument, who can say “I don’t know yet” without discomfort, and who
            understand that precision is a form of care.
          </p>
          <figure>
            <div class="ph wide">
              <AppImage
                name="practice-1"
                alt="Wall panels in brick, timber, tile and metal"
                sizes="(max-width: 820px) 100vw, 55vw"
              />
            </div>
            <figcaption class="lbl">Wall panels in brick, timber, tile and metal</figcaption>
          </figure>
          <ul class="perks">
            <li v-for="p in perks" :key="p">{{ p }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="sec s-dark">
      <div class="wrap">
        <SectionHead number="03" label="Open Positions"
          >Join the <em>practice.</em></SectionHead
        >
        <div class="jobs">
          <details v-for="(j, i) in jobs" :id="j.slug" :key="j.title" :open="i === 0">
            <summary>
              <h3 class="job-heading">
                <span class="lbl"><b>0{{ i + 1 }}</b></span>
                <span class="dsp name">{{ j.title }}</span>
                <span class="lbl">{{ j.location }} — {{ j.type }}</span>
              </h3>
            </summary>
            <div class="detail">
              <p class="lbl">Posted <time :datetime="j.datePosted">{{ formatDate(j.datePosted) }}</time></p>
              <p class="body-txt">{{ j.description }}</p>
              <ul>
                <li v-for="r in j.requirements" :key="r">{{ r }}</li>
              </ul>
              <a
                class="btn btn-ghost"
                :href="`mailto:${site.careersEmail}?subject=${encodeURIComponent('Application — ' + j.title)}`"
                >Apply by Email <span aria-hidden="true">→</span></a
              >
            </div>
          </details>
        </div>
      </div>
    </section>

    <CtaBand />
  </div>
</template>

<style scoped>
h1 {
  max-width: 16ch;
  margin-block: 1.4rem;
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
.perks {
  margin-top: 3.6rem;
  border-top: 1px solid var(--line);
}
.perks li {
  padding-block: 1rem;
  border-bottom: 1px solid var(--line);
  font-weight: 300;
}
.jobs {
  max-width: 900px;
  border-top: 1px solid var(--line);
}
details {
  border-bottom: 1px solid var(--line);
}
summary {
  padding-block: 1.5rem;
  list-style: none;
  cursor: pointer;
}
.job-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.6rem 1.4rem;
  font-size: inherit;
  font-weight: inherit;
}
summary::-webkit-details-marker {
  display: none;
}
.name {
  font-size: clamp(1.3rem, 2vw, 1.7rem);
}
.detail {
  padding-bottom: 1.8rem;
}
.detail ul {
  margin-block: 1rem 1.6rem;
  font-weight: 300;
  color: var(--body);
}
.detail li {
  padding-left: 1.2rem;
  margin-bottom: 0.4rem;
}
.detail li::before {
  content: "— ";
  margin-left: -1.2rem;
  color: var(--accent);
}
@media (max-width: 820px) {
  .cols {
    grid-template-columns: 1fr;
  }
}
</style>
