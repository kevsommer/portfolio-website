<template>
  <main class="pt-36 pb-24 px-6 max-w-5xl mx-auto">

    <!-- ─── Intro ─────────────────────────────────────────── -->
    <section class="mb-24">
      <p class="section-label">About</p>
      <div class="flex flex-col md:flex-row md:items-start gap-10">
        <img
          src="/portrait.jpg"
          alt="Kevin Sommer"
          class="w-36 h-36 rounded-full object-cover border border-terminal-line shrink-0"
        />
        <div>
          <h1 class="text-4xl md:text-5xl font-bold text-terminal-text leading-tight tracking-tight mb-8">
            Kevin Sommer
          </h1>
          <p class="text-terminal-dim leading-relaxed max-w-2xl">
            Full Stack Developer based in Berlin. I enjoy building tools and interfaces that are
            both functional and well-crafted. M.Sc. in Computer Science from RWTH Aachen University.
          </p>
        </div>
      </div>
    </section>

    <!-- ─── Experience ───────────────────────────────────── -->
    <section class="mb-24">
      <p class="section-label">Experience</p>
      <div class="space-y-10">
        <div
          v-for="job in workExperience"
          :key="job.company + job.role"
          class="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-y-1 gap-x-8"
        >
          <div>
            <h3 class="text-terminal-text font-medium mb-1">{{ job.role }}</h3>
            <p class="text-terminal-purple text-sm mb-3">{{ job.company }}</p>
            <p v-if="job.description" class="text-terminal-dim text-sm leading-relaxed max-w-xl">
              {{ job.description }}
            </p>
          </div>
          <span class="text-terminal-dim text-sm md:text-right shrink-0">{{ job.period }}</span>
        </div>
      </div>
    </section>

    <!-- ─── Education ─────────────────────────────────────── -->
    <section class="mb-24">
      <p class="section-label">Education</p>
      <div class="space-y-10">
        <div
          v-for="edu in education"
          :key="edu.degree"
          class="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-y-1 gap-x-8"
        >
          <div>
            <h3 class="text-terminal-text font-medium mb-1">{{ edu.degree }}</h3>
            <p class="text-terminal-purple text-sm mb-4">{{ edu.institution }}</p>
            <div v-if="edu.courses?.length" class="flex flex-wrap gap-1.5">
              <span v-for="course in edu.courses" :key="course" class="tag">{{ course }}</span>
            </div>
          </div>
          <span class="text-terminal-dim text-sm md:text-right shrink-0">{{ edu.period }}</span>
        </div>
      </div>
    </section>

    <!-- ─── Skills ────────────────────────────────────────── -->
    <section>
      <p class="section-label">Skills</p>
      <div class="space-y-5">
        <div
          v-for="(values, key) in skills"
          :key="key"
          class="flex items-start gap-8"
        >
          <span class="text-terminal-cyan text-sm w-20 shrink-0 capitalize pt-0.5">{{ key }}</span>
          <div class="flex flex-wrap gap-1.5">
            <TechTag v-for="val in values" :key="val" :tag="val" />
          </div>
        </div>
      </div>
    </section>

  </main>
</template>

<script setup lang="ts">
import { workExperience, education, skills } from '~/data/resume'

useSeoMeta({
  title: 'About — Kevin Sommer',
  description: 'Full Stack Developer based in Berlin, Germany.',
})
</script>
