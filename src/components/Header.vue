<script setup lang="ts">
import { RouterLink } from "vue-router";
import ThemeButton from "@/components/ThemeButton.vue";
import { site } from "@/content";

const links = [
  { href: "/work/", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#services", label: "Services" },
  { href: "/writing/", label: "Writing" },
];

/** The yellow top of every page. */
</script>

<template>
  <header class="bg-sun text-on-sun">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <nav
        aria-label="Main"
        class="no-print grid grid-cols-[1fr_auto] items-center gap-x-6 py-4 font-semibold md:grid-cols-[1fr_auto_auto]"
      >
        <RouterLink to="/" class="inline-flex min-h-11 items-center text-xl font-bold tracking-tight">
          {{ site.name }}
        </RouterLink>
        <div class="flex items-center gap-1 md:order-last">
          <ThemeButton />
          <RouterLink
            to="/#contact"
            class="inline-flex min-h-11 items-center rounded-full bg-on-sun px-5 text-white hover:underline"
          >
            Write to me
          </RouterLink>
        </div>
        <div class="col-span-2 -mx-2 flex flex-wrap md:col-span-1 md:mx-0">
          <RouterLink
            v-for="l in links"
            :key="l.href"
            :to="l.href"
            class="inline-flex min-h-11 items-center px-2 hover:underline md:px-3"
          >
            {{ l.label }}
          </RouterLink>
        </div>
      </nav>
      <slot />
    </div>
  </header>
</template>
