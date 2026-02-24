<template>
  <main class="pt-36 pb-24 px-6 max-w-5xl mx-auto">

    <p class="section-label">Work</p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <ProjectCard
        v-for="(project, i) in projects"
        :key="project.slug"
        :project="project"
        :index="i"
      />
    </div>

  </main>
</template>

<script setup lang="ts">
import { projects } from '~/data/projects'

useSeoMeta({
  title: 'Work — Kevin Sommer',
  description: 'Projects and side projects by Kevin Sommer.',
})
</script>
