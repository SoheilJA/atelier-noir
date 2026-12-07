<script setup lang="ts">
const route = useRoute();
const category = categories.find((c) => c.slug === route.params.slug)!;

if (!category) {
  throw createError({
    statusCode: 404,
    statusMessage: "Category not found",
    fatal: true,
  });
}

const items = articles.filter((a) => a.categorySlug === category.slug);

useSeo({
  title: `${category.title} Journal`,
  path: `/journal/category/${category.slug}`,
  description: category.seoDescription,
  breadcrumbs: [{ name: "Journal", path: "/journal" }],
});
</script>

<template>
  <div>
    <PageHero :image="items[0]?.image ?? 'statement'">
      <p class="lbl">
        Journal — {{ items.length }}
        {{ items.length === 1 ? "article" : "articles" }}
      </p>
      <h1 class="dsp h-page">{{ category.title }}</h1>
      <p class="lead">{{ category.description }}</p>
    </PageHero>

    <section class="sec s-dark">
      <div class="wrap">
        <h2 class="sr-only">Articles</h2>
        <CategoryNav />
        <ArticleGrid :items="items" />
      </div>
    </section>
    <NewsletterBand />
  </div>
</template>

<style scoped>
h1 {
  margin-block: 0.8rem 1.2rem;
}
</style>
