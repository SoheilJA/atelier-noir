<script setup lang="ts">
useSeo({
  title: "Terms of Use",
  path: "/terms",
  description: "Read the terms of use for ATELIER NOIR, a fictional architecture studio website, including intellectual property, project imagery and demonstration content.",
});

const sections = [
  {
    title: "Use of this website",
    text: "By using this website you agree to these terms. The content is provided for general information about the studio and its work and may be updated at any time without notice.",
  },
  {
    title: "About this website",
    text: "This website is a conceptual design and development project. The studio, its people, projects, clients, articles and contact details are fictional and do not describe real entities or engagements.",
  },
  {
    title: "Intellectual property",
    text: "The text, design and code of this website are protected. Images are illustrative stock photography and do not depict the projects described. You may not copy or redistribute the content without permission.",
  },
  {
    title: "Liability",
    text: "Nothing on this website is professional advice. The content is provided as is, without warranty of accuracy or fitness for a particular purpose, and we are not liable for losses arising from its use.",
  },
  {
    title: "Governing law",
    text: "These terms are governed by Danish law. Any dispute is subject to the exclusive jurisdiction of the courts of Copenhagen.",
  },
];
</script>

<template>
  <LegalPage
    title="Terms of Use"
    updated="December 2026"
    :sections="sections"
  />
</template>
