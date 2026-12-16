<template>
  <span class="tag inline-flex items-center gap-1">
    <Icon v-if="icon" :icon="icon" style="width: 0.8em; height: 0.8em;" class="shrink-0" />
    {{ tag }}
  </span>
</template>

<script setup lang="ts">
import { Icon } from '@iconify/vue'

const props = defineProps<{ tag: string }>()

const iconMap: Record<string, string> = {
  'React': 'devicon:react',
  'Vue': 'devicon:vuejs',
  'TypeScript': 'devicon:typescript',
  'Nuxt': 'devicon:nuxtjs',
  'Astro': 'devicon:astro',
  'Python': 'devicon:python',
  'Elixir': 'devicon:elixir',
  'FastAPI': 'devicon:fastapi',
  'Git': 'devicon:git',
  'Go': 'devicon:go',
  'Docker': 'devicon:docker',
  'SQLite': 'devicon:sqlite',
  'Three.js': 'devicon:threejs',
  'Perl': 'devicon:perl',
  'C': 'devicon:c',
  'WebAssembly': 'devicon:wasm',
}

const icon = computed(() => iconMap[props.tag])
</script>
