<script setup lang="ts">
const id = useId();
const email = ref("");
const website = ref("");
const error = ref("");
const status = ref<"idle" | "sending" | "done">("idle");
const emailInput = useTemplateRef("emailInput");
const success = useTemplateRef("success");

async function submit() {
  if (!isEmail(email.value.trim())) {
    error.value = "Please enter a valid email address.";
    emailInput.value?.focus();
    return;
  }
  error.value = "";
  status.value = "sending";
  try {
    await new Promise(resolve => setTimeout(resolve, 600));
    status.value = "done";
    await nextTick();
    success.value?.focus();
  } catch {
    status.value = "idle";
    error.value = "Something went wrong. Please try again.";
  }
}
</script>

<template>
  <p
    v-if="status === 'done'"
    ref="success"
    class="ok"
    role="status"
    tabindex="-1"
  >
    Thank you — you are on the list.
  </p>
  <form v-else class="nl" novalidate @submit.prevent="submit">
    <label :for="id" class="sr-only">Email address</label>
    <input
      :id="id"
      ref="emailInput"
      v-model="email"
      type="email"
      placeholder="Your email address"
      autocomplete="email"
      required
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error ? `${id}-error` : undefined"
    />
    <input
      v-model="website"
      class="trap"
      type="text"
      tabindex="-1"
      autocomplete="off"
      aria-hidden="true"
    />
    <button type="submit" class="tlk" :disabled="status === 'sending'">
      Subscribe →
    </button>
    <p v-if="error" :id="`${id}-error`" class="err" role="alert">{{ error }}</p>
  </form>
</template>

<style scoped>
.nl {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  max-width: 560px;
  border-bottom: 1px solid var(--line);
}
input[type="email"] {
  flex: 1;
  min-width: 0;
  padding: 1rem 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 300;
}
.nl:focus-within {
  border-color: var(--accent);
}
.trap {
  position: absolute;
  left: -9999px;
}
.nl button {
  border-bottom: 0;
}
.err {
  flex-basis: 100%;
  padding-bottom: 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--accent);
}
.ok {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  font-style: italic;
  color: var(--accent);
}
</style>
