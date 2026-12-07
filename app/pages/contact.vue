<script setup lang="ts">
const faqs = [...faqGroups[2]!.items, faqGroups[3]!.items[0]!]

const { url, absoluteUrl } = useSeo({
  title: 'Contact',
  path: '/contact',
  description: 'Start a conversation with ATELIER NOIR in Copenhagen about your architecture, interior or hospitality project, and learn how our design process can help.',
})
useJsonLd('contact', {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': absoluteUrl('/#studio'),
  name: 'ATELIER NOIR',
  legalName: site.legalName,
  description: 'Architecture, interior architecture and spatial design studio in Copenhagen.',
  url: url.value,
  email: site.email,
  image: absoluteUrl('/og/default.jpg'),
  parentOrganization: { '@id': absoluteUrl('/#organization') },
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.street,
    addressLocality: 'Copenhagen K',
    postalCode: '1432',
    addressCountry: 'DK',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },
})
</script>

<template>
  <div>
    <PageHero image="studio-hero">
      <p class="lbl"><b>( 01 )</b> — Contact</p>
      <h1 class="dsp h-page">Let’s begin with a <em>conversation.</em></h1>
      <p class="lead">Every meaningful project starts with a question. Tell us a little about yours.</p>
    </PageHero>

    <section class="sec s-ivory">
      <div class="wrap cols">
        <aside class="info">
          <p class="lbl"><b>( 02 )</b> — The Studio</p>
          <h2 class="dsp name">{{ site.name }}</h2>
          <address class="body-txt">{{ site.street }}<br>{{ site.city }}</address>
          <dl class="details">
            <div>
              <dt class="lbl">Email</dt>
              <dd><a class="tlk" :href="`mailto:${site.email}`">{{ site.email }}</a></dd>
            </div>
            <div>
              <dt class="lbl">Office Hours</dt>
              <dd>Mon — Fri, 09.00 — 17.00 CET</dd>
            </div>
          </dl>
        </aside>
        <div>
          <h2 class="dsp title">Project inquiry.</h2>
          <ContactForm />
        </div>
      </div>
    </section>

    <section class="sec s-dark">
      <div class="wrap">
        <SectionHead number="03" label="Before You Write" to="/faq" link-text="All Questions">Asked <em>often.</em></SectionHead>
        <FaqList :items="faqs" />
      </div>
    </section>
  </div>
</template>

<style scoped>
h1 { max-width: 16ch; margin-block: 1.4rem; }
.cols { display: grid; grid-template-columns: 5fr 7fr; gap: clamp(1.6rem, 3vw, 3rem); align-items: start; }
.info { position: sticky; top: 120px; }
.name { margin-block: 1.2rem; font-size: clamp(1.7rem, 2.6vw, 2.4rem); }
address { margin-bottom: 2rem; font-style: normal; }
.details { border-top: 1px solid var(--line); }
.details > div { padding-block: 1rem; border-bottom: 1px solid var(--line); }
.details dt { margin-bottom: 0.25rem; }
.details dd { font-weight: 300; }
.title { margin-bottom: 2rem; font-size: clamp(1.6rem, 2.4vw, 2.2rem); }
@media (max-width: 820px) { .cols { grid-template-columns: 1fr; } .info { position: static; } }
</style>
