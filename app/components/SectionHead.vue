<script setup lang="ts">
defineProps<{
  number: string;
  label: string;
  to?: string;
  linkText?: string;
}>();
</script>

<template>
  <div class="head">
    <div>
      <p class="lbl">
        <b>( {{ number }} )</b> — {{ label }}
      </p>
      <h2 class="dsp h-sec"><slot /></h2>
    </div>
    <NuxtLink v-if="to" :to="to" class="tlk">{{ linkText }}</NuxtLink>
  </div>
</template>

<style scoped>
.head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 2.5rem;
  margin-bottom: clamp(2.6rem, 5vw, 4.6rem);
}
h2 {
  margin-top: 1.3rem;
}
</style>
