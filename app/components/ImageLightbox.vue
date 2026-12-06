<script setup lang="ts">
const props = defineProps<{ images: { image: string; caption: string }[] }>();

const dialog = useTemplateRef("dialog");
const index = ref<number | null>(null);
const current = computed(() =>
  index.value === null ? null : props.images[index.value],
);

function open(i: number) {
  index.value = i;
  dialog.value?.showModal();
}
function step(direction: number) {
  if (index.value === null) return;
  index.value =
    (index.value + direction + props.images.length) % props.images.length;
}

defineExpose({ open });
</script>

<template>
  <dialog
    data-lenis-prevent
    ref="dialog"
    class="lightbox"
    aria-label="Image viewer"
    @close="index = null"
    @keydown.left="step(-1)"
    @keydown.right="step(1)"
  >
    <div class="bar">
      <p class="lbl" aria-live="polite">
        {{ (index ?? 0) + 1 }} / {{ images.length }}
      </p>
      <button type="button" class="tlk" @click="dialog?.close()">Close</button>
    </div>

    <figure v-if="current">
      <AppImage
        :key="current.image"
        :name="current.image"
        :alt="current.caption"
        class="full"
      />
      <figcaption class="lbl">{{ current.caption }}</figcaption>
    </figure>

    <div class="bar">
      <button type="button" class="tlk" @click="step(-1)">← Previous</button>
      <button type="button" class="tlk" @click="step(1)">Next →</button>
    </div>
  </dialog>
</template>

<style scoped>
.lightbox {
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  padding: 24px var(--gut);
  border: 0;
  background: rgb(16 16 15 / 0.97);
  color: var(--ivory);
}
.lightbox[open] {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;
}
.bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
figure {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 1rem;
  min-height: 0;
  flex: 1;
  text-align: center;
}
.full {
  width: 100%;
  min-height: 0;
  flex: 1;
  object-fit: contain;
  filter: grayscale(1) sepia(0.16) contrast(1.06);
}
.tlk {
  min-height: 44px;
}
</style>
