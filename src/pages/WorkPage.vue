<script setup lang="ts">
import Header from "@/components/Header.vue";
import ProjectList from "@/components/ProjectList.vue";
import { projects } from "@/content";
import { usePage } from "@/lib/page";

usePage({ title: "Work", description: "All projects, newest first.", path: "/work/" });
</script>

<template>
  <Header>
    <h1 class="pt-10 pb-12 text-5xl leading-none font-bold tracking-tight sm:pt-16 sm:pb-16 sm:text-7xl">Work</h1>
  </Header>
  <main class="mx-auto w-full max-w-6xl px-5 pt-10 pb-24 sm:px-8"><ProjectList :projects="projects" /></main>
</template>
