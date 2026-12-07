<script setup lang="ts">
useSeo({
  title: "Privacy Policy",
  path: "/privacy",
  description:
    "Read the ATELIER NOIR privacy policy for information about personal data, cookies and your rights when browsing our architecture website or contacting us.",
});

const sections = [
  {
    title: "What we collect",
    text: "We only collect what you send us: the name, email address, phone number and message you enter in our enquiry form, and the email address you enter to subscribe to the journal newsletter. We do not collect any other personal data through this website.",
  },
  {
    title: "How we use it",
    text: "Enquiries are used to reply to you and to assess whether the studio can take on your project. Newsletter addresses are used only to send the monthly journal letter, and you can unsubscribe at any time. We do not sell or share your data for marketing.",
  },
  {
    title: "Storage and retention",
    text: "Submissions are stored in a database hosted by Cloudflare. Enquiries are kept for up to 24 months after our last contact with you, and newsletter addresses until you unsubscribe. Our hosting provider processes technical request data, such as IP addresses, to deliver and secure the website.",
  },
  {
    title: "Cookies and analytics",
    text: "This website does not use advertising or tracking cookies, and does not run third-party analytics. Fonts, scripts and images are served from our own domain.",
  },
  {
    title: "Your rights",
    text: "Under the GDPR you have the right to access, correct, export and erase your personal data, and to object to its processing. To exercise any of these rights, write to us and we will respond within 30 days.",
  },
  {
    title: "Contact",
    text: `Questions about this notice can be sent to ${site.email}.`,
  },
];
</script>

<template>
  <LegalPage
    title="Privacy Policy"
    updated="December 2026"
    :sections="sections"
  />
</template>
