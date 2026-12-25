<script setup lang="ts">
import Header from "@/components/Header.vue";
import PrintButton from "@/components/PrintButton.vue";
import { site, experience, projects, toolbox } from "@/content";
import { usePage } from "@/lib/page";

const heading = "text-2xl font-bold tracking-tight";

/** Built from the same content as the rest of the site, so it is never out of date. */

usePage({ title: "CV", description: `The CV of ${site.name}, ready to print.`, path: "/cv/" });
</script>

<template>
  <Header>
    <div class="flex flex-wrap items-end justify-between gap-6 pt-10 pb-12 print:pt-0 print:pb-4">
      <div>
        <h1 class="text-5xl leading-none font-bold tracking-tight sm:text-7xl print:text-4xl">{{ site.name }}</h1>
        <p class="mt-4 text-xl">{{ site.jobTitle }}, {{ site.city }}, {{ site.email }}</p>
      </div>
      <PrintButton />
    </div>
  </Header>
  <main class="mx-auto w-full max-w-6xl space-y-12 px-5 pt-12 pb-24 sm:px-8 print:space-y-6 print:pt-4 print:pb-0">
    <p class="max-w-3xl text-xl print:text-base">{{ site.about[0] }}</p>
    <section>
      <h2 :class="heading">Experience</h2>
      <ol class="mt-4 space-y-6 print:space-y-3">
        <li
          v-for="job in experience"
          :key="job.from"
          class="grid break-inside-avoid gap-x-10 sm:grid-cols-[10rem_1fr] print:grid-cols-[8rem_1fr]"
        >
          <p class="text-muted">{{ job.from }} to {{ job.to }}</p>
          <div class="max-w-2xl">
            <h3 class="font-bold">{{ job.title }}, {{ job.place }}</h3>
            <p>{{ job.text }}</p>
          </div>
        </li>
      </ol>
    </section>
    <section>
      <h2 :class="heading">Projects</h2>
      <ul class="mt-4 space-y-4 print:space-y-2">
        <li
          v-for="p in projects"
          :key="p.slug"
          class="grid break-inside-avoid gap-x-10 sm:grid-cols-[10rem_1fr] print:grid-cols-[8rem_1fr]"
        >
          <p class="text-muted">{{ p.year }}</p>
          <p class="max-w-2xl">
            <strong>{{ p.title }}.</strong>
            {{ p.summary }}
          </p>
        </li>
      </ul>
    </section>
    <section>
      <h2 :class="heading">Tools</h2>
      <dl class="mt-4 space-y-2">
        <div
          v-for="g in toolbox"
          :key="g.group"
          class="grid gap-x-10 sm:grid-cols-[10rem_1fr] print:grid-cols-[8rem_1fr]"
        >
          <dt class="text-muted">{{ g.group }}</dt>
          <dd>{{ g.tools.join(", ") }}</dd>
        </div>
      </dl>
    </section>
  </main>
</template>
