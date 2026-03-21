<template>
  <main class="pt-36 pb-24 px-6 max-w-5xl mx-auto">

    <!-- ─── Hero ──────────────────────────────────────────── -->
    <section class="mb-32 opacity-0 animate-[fade-up_0.6s_ease-out_forwards]">
      <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-8">
        <div class="text-center md:text-left">
          <p class="text-terminal-dim text-sm mb-5">
            Full Stack Developer &middot; Berlin, Germany
          </p>
          <h1 class="text-5xl md:text-7xl font-bold text-terminal-text leading-tight tracking-tight">
            Kevin Sommer
          </h1>
        </div>
        <img
          src="/portrait.jpg"
          alt="Kevin Sommer"
          class="rounded-lg md:rounded-2xl border border-terminal-line shrink-0 md:mt-2 mx-auto md:mx-0 max-w-[200px] md:max-w-none md:max-h-64 md:w-auto"
        />
      </div>
      <p class="text-terminal-dim leading-relaxed max-w-lg mb-10">
        I build web applications with a focus on clean interfaces and solid backends.
        Currently working at Modell Aachen.
      </p>
      <div class="flex flex-wrap gap-3 text-sm">
        <NuxtLink
          to="/work"
          class="border border-white/10 text-terminal-text px-5 py-2
                 hover:border-terminal-cyan/40 hover:text-terminal-cyan
                 transition-all duration-200"
        >Work</NuxtLink>
        <NuxtLink
          to="/about"
          class="text-terminal-dim px-5 py-2 hover:text-terminal-text transition-colors duration-200"
        >About</NuxtLink>
        <a
          href="mailto:kevsommer96@gmail.com"
          class="text-terminal-dim px-5 py-2 hover:text-terminal-text transition-colors duration-200"
        >Contact</a>
      </div>
    </section>

    <!-- ─── Selected Work ────────────────────────────────── -->
    <section class="opacity-0 animate-[fade-up_0.6s_ease-out_0.15s_forwards]">
      <p class="section-label">Selected Work</p>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        <ProjectCard
          v-for="(project, i) in featured"
          :key="project.slug"
          :project="project"
          :index="i"
        />
      </div>

      <NuxtLink
        to="/work"
        class="text-sm text-terminal-dim hover:text-terminal-cyan transition-colors duration-200 group"
      >View all projects <span class="text-terminal-cyan group-hover:translate-x-0.5 inline-block transition-transform duration-200">→</span></NuxtLink>
    </section>

  </main>
</template>

<script setup lang="ts">
import { projects } from '~/data/projects'

const featured = projects.filter(p => p.featured).slice(0, 3)
</script>
