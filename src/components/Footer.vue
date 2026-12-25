<script setup lang="ts">
import { RouterLink } from "vue-router";
import { site } from "@/content";
</script>

<template>
  <footer class="no-print mt-auto bg-sea text-on-sea">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 px-5 py-6 sm:px-8">
      <p>{{ site.name }}, {{ site.city }}</p>
      <ul class="flex flex-wrap gap-x-6">
        <li v-for="l in site.links" :key="l.label">
          <a :href="l.url" class="inline-flex min-h-11 items-center hover:underline">{{ l.label }}</a>
        </li>
        <li><RouterLink to="/cv/" class="inline-flex min-h-11 items-center hover:underline">CV</RouterLink></li>
        <li><a href="/feed.xml" class="inline-flex min-h-11 items-center hover:underline">RSS</a></li>
      </ul>
    </div>
  </footer>
</template>
