<script setup lang="ts">
import { RouterLink } from "vue-router";
import Header from "@/components/Header.vue";
import { usePage } from "@/lib/page";

usePage({ title: "Page not found" });
</script>

<template>
  <Header>
    <main class="min-h-[70vh] pt-16">
      <h1 class="text-5xl leading-none font-bold tracking-tight sm:text-7xl">This page doesn’t exist</h1>
      <p class="mt-6 text-xl">
        The address may have changed.
        <RouterLink to="/work/" class="font-semibold underline">See all work</RouterLink>
      </p>
    </main>
  </Header>
</template>
