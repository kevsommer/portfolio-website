<template>
  <main class="pt-36 pb-24 px-6 max-w-6xl mx-auto opacity-0 animate-[fade-up_0.6s_ease-out_forwards]">

    <NuxtLink
      to="/work"
      class="text-xs text-terminal-dim hover:text-terminal-cyan transition-colors duration-200 mb-10 inline-block"
    >← Work</NuxtLink>

    <div class="grid grid-cols-1 lg:grid-cols-[1fr_30%] gap-12 items-start">

      <!-- Left: image -->
      <div>
        <img
          v-if="project.img"
          :src="project.img"
          :alt="project.title"
          class="w-full border border-white/5"
        />
      </div>

      <!-- Right: description column -->
      <div class="lg:sticky lg:top-32">
        <p class="section-label">{{ project.title }}</p>

        <div class="flex flex-wrap gap-1.5 mb-8">
          <span v-for="tag in project.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>

        <div class="space-y-6 text-xs text-terminal-dim leading-relaxed mb-8">
          <div v-for="(section, i) in project.longDescription" :key="i">
            <h2 v-if="section.heading" class="text-terminal-text font-medium text-xs mb-2">{{ section.heading }}</h2>
            <p>{{ section.body }}</p>
          </div>
        </div>

        <div class="flex gap-4 text-xs divider pt-6">
          <a
            v-if="project.live"
            :href="project.live"
            target="_blank"
            rel="noopener noreferrer"
            class="text-terminal-cyan hover:text-terminal-text transition-colors duration-200"
          >Live site ↗</a>
          <a
            v-if="project.github"
            :href="project.github"
            target="_blank"
            rel="noopener noreferrer"
            class="text-terminal-dim hover:text-terminal-text transition-colors duration-200"
          >GitHub ↗</a>
        </div>
      </div>

    </div>

  </main>
</template>

<script setup lang="ts">
import { projects } from '~/data/projects'

const route = useRoute()
const project = projects.find(p => p.slug === route.params.slug)

if (!project) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

useSeoMeta({
  title: `${project.title} — Kevin Sommer`,
  description: project.description,
})
</script>
