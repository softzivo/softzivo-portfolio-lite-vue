<script setup lang="ts">
import { RouterLink } from "vue-router";
import Header from "@/components/Header.vue";
import { usePage } from "@/lib/page";
import { formatDate, posts } from "@/lib/posts";

const { slug } = defineProps<{ slug: string }>();

// The router only lets through addresses that exist.
const index = posts.findIndex((p) => p.slug === slug);
const post = posts[index]!;
const next = posts[(index + 1) % posts.length]!;

usePage({ title: post.title, description: post.summary, path: `/writing/${slug}/`, published: post.date });
</script>

<template>
  <Header>
    <div class="mx-auto max-w-3xl pt-10 pb-12 sm:pt-16 sm:pb-16">
      <h1 class="text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-7xl">{{ post.title }}</h1>
      <p class="mt-6">
        <time :datetime="post.date">{{ formatDate(post.date) }},</time>
        {{ post.minutes }} min read
      </p>
    </div>
  </Header>
  <main class="mx-auto w-full max-w-6xl px-5 pt-12 pb-24 sm:px-8">
    <div class="mx-auto max-w-3xl">
      <!-- The HTML comes from the Markdown files in this project, not from visitors. -->
      <article class="prose" v-html="post.html" />
      <p v-if="next !== post" class="mt-20 border-t-[6px] border-line pt-6 text-2xl font-bold sm:text-3xl">
        <RouterLink :to="`/writing/${next.slug}/`" class="hover:underline">Read next: {{ next.title }}</RouterLink>
      </p>
    </div>
  </main>
</template>
