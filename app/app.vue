<script setup lang="ts">
// قبل از رندر اجرا می‌شود: فقط در اولین بازدید هر نشست پریلودر را فعال می‌کند
useHead({
  script: [
    {
      tagPosition: "head",
      innerHTML: `(function(){var h=document.documentElement;try{if(!sessionStorage.getItem('an-pre')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)h.classList.add('pre')}catch(e){}})()`,
    },
  ],
});
</script>

<template>
  <div>
    <AppPreloader />
    <NuxtLoadingIndicator color="#c0825f" :height="2" :throttle="200" />
    <a class="skip-link" href="#main">Skip to content</a>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
