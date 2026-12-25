<script setup lang="ts">
import { Printer } from "@lucide/vue";

function print() {
  window.print();
}
</script>

<template>
  <button
    type="button"
    @click="print"
    class="no-print inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-on-sun px-6 font-semibold text-white hover:underline"
  >
    <Printer aria-hidden="true" class="h-5 w-5" />
    Print or save as PDF
  </button>
</template>
