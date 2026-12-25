<script setup lang="ts">
import { Check } from "@lucide/vue";
import { RouterLink } from "vue-router";
import Header from "@/components/Header.vue";
import Harbour from "@/components/Harbour.vue";
import Section from "@/components/Section.vue";
import PostList from "@/components/PostList.vue";
import CopyEmail from "@/components/CopyEmail.vue";
import { site, projects, toolbox, experience, services } from "@/content";
import { usePage } from "@/lib/page";
import { posts } from "@/lib/posts";

usePage({ path: "/" });
</script>

<template>
  <Header>
    <h1
      class="max-w-4xl pt-10 text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:pt-12 sm:text-6xl lg:text-7xl"
    >
      {{ site.headline }}
    </h1>
    <div class="flex flex-wrap items-center gap-3 pt-8 pb-2">
      <RouterLink
        to="/#work"
        class="inline-flex min-h-12 items-center rounded-full bg-on-sun px-6 font-semibold text-white hover:underline"
      >
        See the work
      </RouterLink>
      <RouterLink
        to="/cv/"
        class="inline-flex min-h-12 items-center rounded-full border-2 border-on-sun px-6 font-semibold hover:underline"
      >
        Read my CV
      </RouterLink>
    </div>
  </Header>
  <div class="bg-sun"><Harbour /></div>
  <!-- The line starts here, in the water, and runs down through every section. -->
  <div class="bg-sea text-on-sea">
    <div class="mx-auto max-w-6xl px-5 sm:px-8">
      <p class="relative pt-3 pb-12 pl-12 text-xl font-semibold sm:pl-20">
        <span aria-hidden="true" class="absolute top-6 bottom-0 left-[11px] w-1.5 bg-sun" />
        <span
          aria-hidden="true"
          class="absolute top-3.5 left-0 h-7 w-7 rounded-full border-[6px] border-sun bg-white"
        />
        {{ site.now }}
      </p>
    </div>
  </div>
  <main>
    <Section id="work" title="Work">
      <ol class="mt-10 space-y-16 sm:space-y-24">
        <li v-for="p in projects.filter((p) => p.featured)" :key="p.slug">
          <article class="group relative grid items-center gap-6 lg:grid-cols-[7fr_5fr] lg:gap-12">
            <img
              :src="p.image"
              :alt="p.imageAlt"
              width="1200"
              height="750"
              class="h-auto w-full rounded-2xl"
              loading="lazy"
            />
            <div>
              <h3 class="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                <RouterLink :to="`/work/${p.slug}/`" class="group-hover:underline after:absolute after:inset-0">
                  {{ p.title }}
                </RouterLink>
              </h3>
              <p class="mt-1 text-muted">{{ p.year }}</p>
              <p class="mt-4 max-w-prose text-xl">{{ p.summary }}</p>
              <p class="mt-4 text-muted">{{ p.tools.join(", ") }}</p>
            </div>
          </article>
        </li>
      </ol>
      <RouterLink
        to="/work/"
        class="mt-14 inline-flex min-h-12 items-center rounded-full bg-sun px-6 font-semibold text-on-sun hover:underline"
      >
        See all {{ projects.length }} projects
      </RouterLink>
    </Section>
    <Section id="about" title="About" tone="panel">
      <div class="mt-8 grid gap-12 lg:grid-cols-[7fr_5fr]">
        <div class="max-w-2xl space-y-4 text-xl">
          <p v-for="text in site.about" :key="text">{{ text }}</p>
        </div>
        <dl class="space-y-6">
          <div v-for="g in toolbox" :key="g.group">
            <dt class="font-semibold">{{ g.group }}</dt>
            <dd class="mt-2">
              <ul class="flex flex-wrap gap-2">
                <li v-for="tool in g.tools" :key="tool" class="rounded-full bg-canvas px-4 py-1">{{ tool }}</li>
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </Section>
    <Section id="experience" title="Experience">
      <ol class="mt-10 space-y-10">
        <li v-for="job in experience" :key="job.from" class="relative grid gap-x-10 gap-y-1 md:grid-cols-[13rem_1fr]">
          <!-- A small stop on the line, for each job. -->
          <span
            aria-hidden="true"
            class="absolute top-2.5 -left-[2.625rem] h-4 w-4 rounded-full bg-line sm:-left-[4.625rem]"
          />
          <p class="text-2xl font-bold tracking-tight">{{ job.from }} to {{ job.to }}</p>
          <div class="max-w-2xl">
            <h3 class="text-2xl font-bold tracking-tight">{{ job.title }}</h3>
            <p class="text-muted">{{ job.place }}</p>
            <p class="mt-2">{{ job.text }}</p>
          </div>
        </li>
      </ol>
    </Section>
    <Section id="services" title="What I can do for you" tone="sea">
      <ul class="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-3">
        <li v-for="s in services" :key="s.title">
          <h3 class="text-2xl font-bold tracking-tight text-sun">{{ s.title }}</h3>
          <p class="mt-3">{{ s.text }}</p>
          <ul class="mt-5 space-y-2">
            <li v-for="item in s.includes" :key="item" class="flex gap-3">
              <Check aria-hidden="true" class="mt-1 h-5 w-5 shrink-0 text-sun" />
              {{ item }}
            </li>
          </ul>
        </li>
      </ul>
    </Section>
    <Section id="writing" title="Writing">
      <div class="mt-4"><PostList :posts="posts.slice(0, 3)" /></div>
      <RouterLink
        v-if="posts.length > 3"
        to="/writing/"
        class="mt-6 inline-flex min-h-11 items-center font-semibold underline"
      >
        All posts
      </RouterLink>
    </Section>
    <Section id="contact" title="Write to me" tone="sun" last>
      <p class="mt-4 max-w-2xl text-xl">
        Tell me what breaks, who it wakes up and when you need it fixed. I answer in English or Swedish.
      </p>
      <p class="mt-8">
        <a
          :href="`mailto:${site.email}`"
          class="text-3xl font-bold tracking-tight break-words underline decoration-4 sm:text-6xl"
        >
          {{ site.email }}
        </a>
      </p>
      <div class="mt-8"><CopyEmail :email="site.email" /></div>
    </Section>
  </main>
</template>
