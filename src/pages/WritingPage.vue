<script setup lang="ts">
import Header from "@/components/Header.vue";
import PostList from "@/components/PostList.vue";
import { usePage } from "@/lib/page";
import { posts } from "@/lib/posts";

usePage({
  title: "Writing",
  description: "Notes from building systems that have to work in bad weather.",
  path: "/writing/",
});
</script>

<template>
  <Header>
    <div class="pt-10 pb-12 sm:pt-16 sm:pb-16">
      <h1 class="text-5xl leading-none font-bold tracking-tight sm:text-7xl">Writing</h1>
      <p class="mt-5 max-w-2xl text-xl sm:text-2xl">Notes from building systems that have to work in bad weather.</p>
    </div>
  </Header>
  <main class="mx-auto w-full max-w-6xl px-5 pt-4 pb-24 sm:px-8"><PostList :posts="posts" level="h2" /></main>
</template>
