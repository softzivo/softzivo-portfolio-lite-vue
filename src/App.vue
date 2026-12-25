<script setup lang="ts">
import { RouterView } from "vue-router";
import Footer from "@/components/Footer.vue";
</script>

<template>
  <RouterView v-slot="{ Component, route }">
    <!-- The key gives every project and post a fresh page. -->
    <component :is="Component" :key="route.path" />
  </RouterView>
  <Footer />
</template>
