<script setup lang="ts">
import { ref, computed } from "vue";
import { Check, Copy } from "@lucide/vue";

const { email } = defineProps<{ email: string }>();

const state = ref<"ready" | "copied" | "failed">("ready");

async function copy() {
  try {
    await navigator.clipboard.writeText(email);
    state.value = "copied";
  } catch {
    state.value = "failed";
  }
  setTimeout(() => (state.value = "ready"), 3000);
}
const Icon = computed(() => (state.value === "copied" ? Check : Copy));
</script>

<template>
  <button
    type="button"
    @click="copy"
    class="inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full border-2 border-on-sun px-6 font-semibold hover:underline"
  >
    <component :is="Icon" aria-hidden="true" class="h-5 w-5" />
    <span aria-live="polite">
      {{ state === "ready" ? "Copy address" : state === "copied" ? "Address copied" : "Select the address to copy it" }}
    </span>
  </button>
</template>
