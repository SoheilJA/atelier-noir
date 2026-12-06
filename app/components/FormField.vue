<script setup lang="ts">
defineProps<{
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  full?: boolean;
}>();
</script>

<template>
  <div class="field" :class="{ full }">
    <label :for="id"
      >{{ label }}<span v-if="optional" class="opt"> (optional)</span></label
    >
    <slot />
    <span :id="`${id}-error`" class="err" role="alert">{{ error }}</span>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}
.full {
  grid-column: 1 / -1;
}
label {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
}
.opt {
  text-transform: none;
  letter-spacing: 0;
}
.err {
  min-height: 1.2em;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--accent);
}
</style>
