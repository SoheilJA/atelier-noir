<script setup lang="ts">
const route = useRoute();
const article = articles.find((a) => a.slug === route.params.slug)!;

if (!article) {
  throw createError({
    statusCode: 404,
    statusMessage: "Article not found",
    fatal: true,
  });
}

const related = articles
  .filter((a) => a.slug !== article.slug)
  .sort(
    (a, b) =>
      Number(b.categorySlug === article.categorySlug) -
      Number(a.categorySlug === article.categorySlug),
  )
  .slice(0, 2);

const copied = ref(false);
const copyStatus = ref("");
async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href);
    copied.value = true;
    copyStatus.value = "Link copied.";
  } catch {
    copied.value = false;
    copyStatus.value = "Unable to copy. Please use the address in your browser.";
  }
}

const { url, absoluteUrl } = useSeo({
  title: article.title,
  path: `/journal/${article.slug}`,
  description: article.seoDescription,
  type: "article",
  image: { src: `/og/${article.image}.jpg`, alt: article.imageAlt },
  breadcrumbs: [
    { name: "Journal", path: "/journal" },
    { name: article.category, path: `/journal/category/${article.categorySlug}` },
  ],
});
useSeoMeta({
  articlePublishedTime: article.date,
  articleAuthor: [article.author],
  articleSection: article.category,
});
useJsonLd("article", {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${url.value}#article`,
  url: url.value,
  mainEntityOfPage: url.value,
  headline: article.title,
  description: article.excerpt,
  author: { "@type": "Person", name: article.author, jobTitle: article.role },
  datePublished: article.date,
  image: {
    "@type": "ImageObject",
    url: absoluteUrl(`/og/${article.image}.jpg`),
    width: 1200,
    height: 630,
    caption: article.imageAlt,
  },
  publisher: { "@id": absoluteUrl("/#organization") },
  articleSection: article.category,
  inLanguage: "en-DK",
});
</script>

<template>
  <div>
    <PageHero :image="article.image" :alt="article.imageAlt">
      <nav class="crumbs lbl" aria-label="Breadcrumb">
        <NuxtLink to="/">Home</NuxtLink> /
        <NuxtLink to="/journal">Journal</NuxtLink> /
        <NuxtLink :to="`/journal/category/${article.categorySlug}`">{{
          article.category
        }}</NuxtLink>
      </nav>
      <h1 class="dsp h-page">{{ article.title }}</h1>
    </PageHero>

    <section class="sec s-ivory">
      <article class="wrap body">
        <p class="lead">{{ article.excerpt }}</p>
        <p class="lbl by">
          {{ article.author }}, {{ article.role }} ·
          <time :datetime="article.date">{{ formatDate(article.date) }}</time> ·
          {{ article.minutes }} min read
        </p>

        <template v-for="(block, i) in article.body" :key="i">
          <h2 v-if="block.type === 'h2'" class="dsp">{{ block.text }}</h2>
          <blockquote v-else-if="block.type === 'quote'" class="dsp">
            “{{ block.text }}”
          </blockquote>
          <figure v-else-if="block.type === 'image'">
            <div class="ph">
              <AppImage
                :name="block.image"
                :alt="block.caption"
                sizes="(max-width: 760px) 100vw, 700px"
              />
            </div>
            <figcaption class="lbl">{{ block.caption }}</figcaption>
          </figure>
          <p v-else class="para">{{ block.text }}</p>
        </template>

        <button type="button" class="tlk" @click="copyLink">
          {{ copied ? "Link Copied" : "Copy Link" }}
        </button>
        <p class="lbl" role="status">{{ copyStatus }}</p>
      </article>
    </section>

    <section class="sec s-dark">
      <div class="wrap">
        <SectionHead
          number="✳"
          label="Continue Reading"
          to="/journal"
          link-text="All Articles"
          >Related <em>articles.</em></SectionHead
        >
        <ArticleGrid :items="related" />
      </div>
    </section>

    <NewsletterBand />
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
  max-width: 18ch;
}
.body {
  max-width: calc(700px + 2 * var(--gut));
}
.by {
  margin-block: 1.5rem 3rem;
}
.para {
  margin-bottom: 1.9rem;
  font-size: 1.08rem;
  font-weight: 300;
  line-height: 1.85;
  color: var(--body);
}
h2 {
  margin-block: 3rem 1.3rem;
  font-size: clamp(1.7rem, 2.6vw, 2.3rem);
}
blockquote {
  margin-block: 2.6rem;
  padding-block: 2.2rem;
  border-block: 1px solid var(--line);
  font-size: clamp(1.5rem, 2.6vw, 2.2rem);
  font-style: italic;
  line-height: 1.3;
  text-align: center;
}
figure {
  margin-block: 2.6rem;
}
figure .ph {
  aspect-ratio: 16 / 10;
}
figcaption {
  margin-top: 0.8rem;
}
</style>
