<script setup lang="ts">
import { RouterLink } from "vue-router";
import { formatDate, type Post } from "@/lib/posts";

const { posts, level = "h3" } = defineProps<{ posts: Post[]; level?: "h2" | "h3" }>();
</script>

<template>
  <ul class="divide-y-2 divide-ink/15">
    <li v-for="p in posts" :key="p.slug" class="group relative grid gap-x-10 gap-y-2 py-8 md:grid-cols-[13rem_1fr]">
      <p class="text-muted">
        {{ formatDate(p.date) }}
        <br />
        {{ p.minutes }} min read
      </p>
      <div>
        <component :is="level" class="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">
          <RouterLink :to="`/writing/${p.slug}/`" class="group-hover:underline after:absolute after:inset-0">
            {{ p.title }}
          </RouterLink>
        </component>
        <p class="mt-2 max-w-prose">{{ p.summary }}</p>
      </div>
    </li>
  </ul>
</template>
