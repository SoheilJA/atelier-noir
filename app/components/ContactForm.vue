<script setup lang="ts">
const form = reactive<InquiryInput>({
  name: "",
  email: "",
  company: "",
  type: "",
  location: "",
  budget: "",
  timeline: "",
  message: "",
  consent: false,
  website: "",
});
const errors = ref<FieldErrors<InquiryInput>>({});
const status = ref<"idle" | "sending" | "sent" | "error">("idle");
const reference = ref("");
const success = useTemplateRef("success");
const nameInput = useTemplateRef("nameInput");

const aria = (key: keyof InquiryInput, id: string) => ({
  "aria-invalid": errors.value[key] ? true : undefined,
  "aria-describedby": errors.value[key] ? `${id}-error` : undefined,
});

async function submit() {
  errors.value = validateInquiry(form);
  if (Object.keys(errors.value).length) {
    await nextTick();
    document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    return;
  }
  status.value = "sending";
  try {
    await new Promise((resolve) => setTimeout(resolve, 700));
    const stamp = new Date().getFullYear().toString().slice(-2);
    reference.value = `AN-${stamp}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    status.value = "sent";
    await nextTick();
    success.value?.focus();
  } catch {
    status.value = "error";
  }
}

async function reset() {
  Object.assign(form, {
    name: "",
    email: "",
    company: "",
    type: "",
    location: "",
    budget: "",
    timeline: "",
    message: "",
    consent: false,
    website: "",
  });
  errors.value = {};
  status.value = "idle";
  await nextTick();
  nameInput.value?.focus();
}
</script>

<template>
  <div>
    <div
      v-if="status === 'sent'"
      ref="success"
      class="success"
      role="status"
      tabindex="-1"
    >
      <p class="ref">REF — {{ reference }}</p>
      <h3 class="dsp">Thank you. Your inquiry has been received.</h3>
      <p class="body-txt">
        We read every message ourselves. Expect a considered reply — with real
        questions, not a brochure — within two working days.
      </p>
      <button type="button" class="btn btn-ghost" @click="reset">
        Send Another Inquiry
      </button>
    </div>

    <form v-else class="form" novalidate @submit.prevent="submit">
      <FormField id="f-name" label="Full Name *" :error="errors.name">
        <input
          id="f-name"
          ref="nameInput"
          v-model="form.name"
          type="text"
          autocomplete="name"
          required
          v-bind="aria('name', 'f-name')"
        />
      </FormField>
      <FormField id="f-email" label="Email Address *" :error="errors.email">
        <input
          id="f-email"
          v-model="form.email"
          type="email"
          autocomplete="email"
          required
          v-bind="aria('email', 'f-email')"
        />
      </FormField>
      <FormField
        id="f-company"
        label="Company / Organization"
        optional
        full
        :error="errors.company"
      >
        <input
          id="f-company"
          v-model="form.company"
          type="text"
          autocomplete="organization"
          v-bind="aria('company', 'f-company')"
        />
      </FormField>
      <FormField id="f-type" label="Project Type *" :error="errors.type">
        <select
          id="f-type"
          v-model="form.type"
          required
          v-bind="aria('type', 'f-type')"
        >
          <option value="">Select…</option>
          <option v-for="o in projectTypes" :key="o" :value="o">{{ o }}</option>
        </select>
      </FormField>
      <FormField
        id="f-location"
        label="Project Location *"
        :error="errors.location"
      >
        <input
          id="f-location"
          v-model="form.location"
          type="text"
          placeholder="City, Country"
          required
          v-bind="aria('location', 'f-location')"
        />
      </FormField>
      <FormField
        id="f-budget"
        label="Approximate Budget"
        optional
        :error="errors.budget"
      >
        <select
          id="f-budget"
          v-model="form.budget"
          v-bind="aria('budget', 'f-budget')"
        >
          <option value="">Select…</option>
          <option v-for="o in budgets" :key="o" :value="o">{{ o }}</option>
        </select>
      </FormField>
      <FormField
        id="f-timeline"
        label="Expected Timeline"
        optional
        :error="errors.timeline"
      >
        <select
          id="f-timeline"
          v-model="form.timeline"
          v-bind="aria('timeline', 'f-timeline')"
        >
          <option value="">Select…</option>
          <option v-for="o in timelines" :key="o" :value="o">{{ o }}</option>
        </select>
      </FormField>
      <FormField id="f-message" label="Message *" full :error="errors.message">
        <textarea
          id="f-message"
          v-model="form.message"
          rows="5"
          required
          placeholder="Tell us about the space, the site, the ambition…"
          v-bind="aria('message', 'f-message')"
        />
      </FormField>

      <div class="field-trap" aria-hidden="true">
        <label for="f-website">Website</label>
        <input
          id="f-website"
          v-model="form.website"
          type="text"
          tabindex="-1"
          autocomplete="off"
        />
      </div>

      <div class="full">
        <label class="check">
          <input
            v-model="form.consent"
            type="checkbox"
            required
            v-bind="aria('consent', 'f-consent')"
            id="f-consent"
          />
          <span
            >I consent to {{ site.name }} storing my details to respond to this
            inquiry. *
            <NuxtLink to="/privacy" class="tlk">Privacy Policy</NuxtLink></span
          >
        </label>
        <span id="f-consent-error" class="err" role="alert">{{
          errors.consent
        }}</span>
      </div>

      <div class="full actions">
        <button
          type="submit"
          class="btn btn-solid"
          :disabled="status === 'sending'"
        >
          {{ status === "sending" ? "Sending…" : "Send Inquiry" }}
          <span aria-hidden="true">→</span>
        </button>
        <p v-if="status === 'error'" class="fail" role="alert">
          Something went wrong. Please try again, or write to us at
          {{ site.email }}.
        </p>
      </div>
    </form>
  </div>
</template>

<style scoped>
.form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2rem 2.2rem;
}
.full {
  grid-column: 1 / -1;
}
input[type="text"],
input[type="email"],
select,
textarea {
  padding: 0.7rem 0;
  border: 0;
  border-bottom: 1px solid var(--line);
  border-radius: 0;
  background-color: transparent;
  color: inherit;
  font: inherit;
  font-weight: 300;
}
select {
  padding-right: 1.4rem;
  cursor: pointer;
}
textarea {
  min-height: 120px;
  resize: vertical;
}
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  border-color: var(--accent);
}
[aria-invalid="true"] {
  border-color: var(--accent);
}
.check {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  cursor: pointer;
  font-size: 0.88rem;
  font-weight: 300;
  color: var(--muted);
}
.check input {
  flex: none;
  width: 18px;
  height: 18px;
  margin-top: 3px;
  accent-color: var(--copper);
}
.err {
  display: block;
  min-height: 1.2em;
  margin-top: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: var(--accent);
}
.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.2rem;
}
.fail {
  font-size: 0.9rem;
  color: var(--accent);
}
.field-trap {
  position: absolute;
  left: -9999px;
}
.success {
  padding: clamp(2.2rem, 4vw, 3.6rem);
  border: 1px solid var(--line);
}
.ref {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  color: var(--accent);
}
.success h3 {
  margin-block: 1.2rem 1rem;
  font-size: clamp(1.8rem, 3vw, 2.6rem);
}
.success .body-txt {
  margin-bottom: 2rem;
}
@media (max-width: 820px) {
  .form {
    grid-template-columns: 1fr;
  }
}
</style>
