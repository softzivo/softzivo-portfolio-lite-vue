<script setup lang="ts">
import { ref, computed } from "vue";
import ProjectCard from "@/components/ProjectCard.vue";
import { type Project } from "@/content";

/** All projects, with one button for each tool that at least two of them use. */
const { projects } = defineProps<{ projects: Project[] }>();

const tool = ref<string | null>(null);
const count = new Map<string, number>();
for (const name of projects.flatMap((p) => p.tools)) count.set(name, (count.get(name) ?? 0) + 1);
const tools = [...count].filter(([, n]) => n > 1).map(([name]) => name);
const shown = computed(() => (tool.value ? projects.filter((p) => p.tools.includes(tool.value!)) : projects));
</script>

<template>
  <div role="group" aria-label="Show projects made with" class="flex flex-wrap gap-2">
    <button
      v-for="name in [null, ...tools]"
      :key="name ?? 'all'"
      type="button"
      :aria-pressed="tool === name"
      @click="tool = name"
      class="min-h-11 cursor-pointer rounded-full bg-panel px-5 font-semibold hover:underline aria-pressed:bg-sun aria-pressed:text-on-sun"
    >
      {{ name ?? "All" }}
    </button>
  </div>
  <p role="status" class="sr-only">{{ shown.length }} projects</p>
  <ul class="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
    <li v-for="p in shown" :key="p.slug"><ProjectCard :project="p" level="h2" /></li>
  </ul>
</template>
