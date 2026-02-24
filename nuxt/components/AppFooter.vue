<template>
  <footer class="divider mt-32">
    <div class="max-w-5xl mx-auto px-6 py-8 flex items-center justify-between text-xs text-terminal-dim">
      <span>Kevin Sommer</span>
      <span>{{ year }}</span>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = ref(new Date().getFullYear())
</script>
