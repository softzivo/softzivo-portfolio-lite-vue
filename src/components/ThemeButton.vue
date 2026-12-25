<script setup lang="ts">
import { Moon, Sun } from "@lucide/vue";

/** Switches between light and dark. Until it is used, the site follows the device. */

function change() {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // Private windows can refuse storage. The choice then lasts for this page.
  }
}
</script>

<template>
  <button
    type="button"
    @click="change"
    aria-label="Switch between light and dark"
    class="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full hover:bg-on-sun/10"
  >
    <Moon aria-hidden="true" class="h-5 w-5 dark:hidden" />
    <Sun aria-hidden="true" class="hidden h-5 w-5 dark:block" />
  </button>
</template>
