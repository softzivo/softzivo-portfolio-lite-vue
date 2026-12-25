<script setup lang="ts">
const navy = "#1b2350";

const { x, y, w = 46, color = "#ffffff" } = defineProps<{ x: number; y: number; w?: number; color?: string }>();
</script>

<template>
  <g :transform="`translate(${x} ${y})`">
    <path :d="`M-6 0L${w / 2} -26L${w + 6} 0Z`" :fill="navy" />
    <rect :width="w" height="34" :fill="color" />
    <rect :x="w / 2 - 6" y="10" width="12" height="13" :fill="navy" />
  </g>
</template>
