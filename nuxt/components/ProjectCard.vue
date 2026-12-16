<template>
  <div class="card relative flex flex-col group">
    <div v-if="project.img" class="overflow-hidden border-b border-white/5">
      <img
        :src="project.img"
        :alt="project.title"
        class="w-full h-44 object-cover object-top opacity-80 hover:opacity-100 transition-opacity duration-300"
      />
    </div>

    <div class="p-6 flex flex-col gap-4 flex-1">
      <div class="flex items-start justify-between gap-4">
        <h3 class="text-terminal-text font-medium text-sm leading-snug">
          <!-- after:inset-0 stretches this link over the whole card, so the other links aren't nested inside it -->
          <NuxtLink :to="`/work/${project.slug}`" class="after:absolute after:inset-0">{{ project.title }}</NuxtLink>
        </h3>
        <div class="relative z-10 flex items-center gap-3 text-xs text-terminal-dim shrink-0">
          <a
            v-if="project.live"
            :href="project.live"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-terminal-cyan transition-colors duration-200"
          >↗</a>
          <a
            v-if="project.github"
            :href="project.github"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-terminal-cyan transition-colors duration-200"
          >gh</a>
        </div>
      </div>

      <p class="text-terminal-dim text-xs leading-relaxed flex-1">{{ project.description }}</p>

      <div class="flex flex-wrap gap-1.5">
        <TechTag v-for="tag in project.tags" :key="tag" :tag="tag" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Project } from '~/data/projects'

defineProps<{
  project: Project
  index: number
}>()
</script>
