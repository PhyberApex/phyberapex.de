<template>
  <div class="nf-root">
    <div class="nf-window">
      <p class="nf-line nf-line--cmd"><span aria-hidden="true">❯ </span>cat ./this-page</p>
      <h1 class="nf-line nf-line--error">404: no such file or directory</h1>
      <p class="nf-line">This page does not exist, or it moved somewhere else.</p>
      <nav class="nf-links" aria-label="Site navigation">
        <router-link to="/">Home</router-link>
        <router-link to="/about">About</router-link>
        <router-link to="/projects">Projects</router-link>
        <router-link to="/cv">CV</router-link>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { usePageHead } from '../composables/usePageHead.js'

usePageHead({
  title: 'Page not found — PhyberApex',
  description: 'This page does not exist on phyberapex.de.',
  path: '/404',
  noindex: true,
})
</script>

<style scoped>
.nf-root {
  min-height: calc(100vh - var(--navbar-height));
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem 1.5rem 4rem;
}

.nf-window {
  width: 100%;
  max-width: 640px;
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 1.75rem 2rem 2rem;
  font-family: var(--font-mono);
  font-size: 0.9rem;
}

.nf-line {
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.nf-line--cmd {
  color: var(--color-accent);
  font-weight: 500;
}

.nf-line--error {
  font-size: inherit;
  color: #f85149;
  margin-bottom: 0.75rem;
}

.nf-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.5rem;
}

.nf-links a {
  font-size: 0.8rem;
  padding: 0.45rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  color: var(--color-text-2);
}

.nf-links a:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}
</style>
