<template>
  <nav class="fixed top-0 left-0 right-0 z-40 bg-terminal-bg/80 backdrop-blur-sm border-b border-white/5">
    <div class="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">

      <NuxtLink
        to="/"
        class="text-sm text-terminal-text hover:text-terminal-cyan transition-colors duration-200"
      >
        Kevin Sommer
      </NuxtLink>

      <div class="flex items-center gap-6 text-sm text-terminal-dim">
        <NuxtLink
          to="/work"
          class="hover:text-terminal-text transition-colors duration-200"
          active-class="!text-terminal-cyan"
        >Work</NuxtLink>
        <NuxtLink
          to="/about"
          class="hover:text-terminal-text transition-colors duration-200"
          active-class="!text-terminal-cyan"
        >About</NuxtLink>
        <a
          href="https://github.com/kevsommer"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-terminal-text transition-colors duration-200"
        >GitHub</a>
      </div>

    </div>
  </nav>
</template>
