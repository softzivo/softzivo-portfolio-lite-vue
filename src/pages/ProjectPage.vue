<script setup lang="ts">
import { RouterLink } from "vue-router";
import Header from "@/components/Header.vue";
import { projects } from "@/content";
import { usePage } from "@/lib/page";

const { slug } = defineProps<{ slug: string }>();

// The router only lets through addresses that exist.
const index = projects.findIndex((p) => p.slug === slug);
const project = projects[index]!;
const next = projects[(index + 1) % projects.length]!;

usePage({ title: project.title, description: project.summary, path: `/work/${slug}/` });
</script>

<template>
  <Header>
    <div class="pt-10 pb-40 sm:pt-16 sm:pb-64">
      <h1 class="text-5xl leading-none font-bold tracking-tight sm:text-7xl">{{ project.title }}</h1>
      <p class="mt-6 max-w-2xl text-xl sm:text-2xl">{{ project.summary }}</p>
    </div>
  </Header>
  <main class="mx-auto w-full max-w-6xl px-5 pb-24 sm:px-8">
    <img
      :src="project.image"
      :alt="project.imageAlt"
      width="1200"
      height="750"
      fetchpriority="high"
      class="-mt-28 h-auto w-full rounded-2xl sm:-mt-48"
    />
    <div class="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-[1fr_2fr]">
      <div>
        <dl class="space-y-5">
          <div>
            <dt class="text-muted">Year</dt>
            <dd class="font-semibold">{{ project.year }}</dd>
          </div>
          <div>
            <dt class="text-muted">My part</dt>
            <dd class="font-semibold">{{ project.role }}</dd>
          </div>
          <div>
            <dt class="text-muted">Made with</dt>
            <dd class="font-semibold">{{ project.tools.join(", ") }}</dd>
          </div>
        </dl>
        <a
          v-if="project.link"
          :href="project.link.url"
          class="mt-8 inline-flex min-h-12 items-center rounded-full bg-sun px-6 font-semibold text-on-sun hover:underline"
        >
          {{ project.link.label }}
        </a>
      </div>
      <div class="max-w-2xl space-y-10">
        <section v-for="part in project.story" :key="part.heading">
          <h2 class="text-2xl font-bold tracking-tight sm:text-3xl">{{ part.heading }}</h2>
          <p class="mt-3 text-xl">{{ part.text }}</p>
        </section>
      </div>
    </div>
    <p v-if="next !== project" class="mt-20 border-t-[6px] border-line pt-6 text-2xl font-bold sm:text-4xl">
      <RouterLink :to="`/work/${next.slug}/`" class="hover:underline">Next stop: {{ next.title }}</RouterLink>
    </p>
  </main>
</template>
