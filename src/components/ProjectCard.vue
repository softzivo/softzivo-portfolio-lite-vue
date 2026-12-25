<script setup lang="ts">
import { RouterLink } from "vue-router";
import { type Project } from "@/content";

const { project, level = "h3" } = defineProps<{ project: Project; level?: "h2" | "h3" }>();
</script>

<template>
  <article class="group relative">
    <img
      :src="project.image"
      :alt="project.imageAlt"
      width="1200"
      height="750"
      class="h-auto w-full rounded-2xl"
      loading="lazy"
    />
    <div class="mt-4 flex items-baseline justify-between gap-4">
      <component :is="level" class="text-2xl leading-tight font-bold tracking-tight">
        <RouterLink :to="`/work/${project.slug}/`" class="group-hover:underline after:absolute after:inset-0">
          {{ project.title }}
        </RouterLink>
      </component>
      <p class="text-muted">{{ project.year }}</p>
    </div>
    <p class="mt-2">{{ project.summary }}</p>
    <p class="mt-2 text-muted">{{ project.tools.join(", ") }}</p>
  </article>
</template>
