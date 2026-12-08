<script setup lang="ts">
import { useData } from "vitepress";
import DefaultTheme from "vitepress/theme";
import Hero from "./Hero.vue";

const { Layout } = DefaultTheme;
const { frontmatter } = useData();
</script>

<template>
  <Layout>
    <template #layout-top>
      <div class="legacy-banner" role="note">
        <span class="legacy-banner-icon" aria-hidden>⚠️</span>
        <span class="legacy-banner-text">
          <strong>Kyrin 0.0.x is end-of-life.</strong>
          Development has stopped. Use the final release
          <code>kyrin@0.0.1-experimental.16</code> (or
          <code>kyrin@legacy</code>) — <code>0.0.1-experimental.15</code> and
          older ship a broken scaffold.
        </span>
      </div>
    </template>
    <template #home-hero-before>
      <Hero />
    </template>
  </Layout>
</template>

<style scoped>
.legacy-banner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  font-size: 0.8125rem;
  line-height: 1.4;
  text-align: center;
  color: var(--vp-c-text-1);
  background: var(--vp-c-brand-soft);
  border-bottom: 1px solid var(--vp-c-divider);
}

.legacy-banner-icon {
  flex-shrink: 0;
}

.legacy-banner-text code {
  font-size: 0.78125rem;
  padding: 0.1rem 0.3rem;
  border-radius: 4px;
  background: var(--vp-c-bg-soft);
}

@media (max-width: 640px) {
  .legacy-banner {
    font-size: 0.75rem;
    padding: 0.5rem 0.75rem;
  }
}
</style>

<style>
/* Hide default VitePress home hero when using custom layout */
.VPHome .VPHero,
.VPHome .VPFeatures {
  display: none !important;
}

/* Brand Colors - Both Themes */
:root {
  --vp-c-brand-1: #3b82f6;
  --vp-c-brand-2: #06b6d4;
  --vp-c-brand-3: #60a5fa;
  --vp-c-brand-soft: rgba(59, 130, 246, 0.15);
}

/* =============== LIGHT THEME =============== */
:root {
  --vp-c-bg: #ffffff;
  --vp-c-bg-soft: #f8fafc;
  --vp-c-bg-mute: #f1f5f9;
  --vp-c-divider: #e2e8f0;
  --vp-c-text-1: #0f172a;
  --vp-c-text-2: #475569;
  --vp-c-text-3: #94a3b8;
}

/* =============== DARK THEME =============== */
.dark {
  --vp-c-bg: #0f172a;
  --vp-c-bg-soft: #1e293b;
  --vp-c-bg-mute: #334155;
  --vp-c-divider: #334155;
  --vp-c-text-1: #f1f5f9;
  --vp-c-text-2: #94a3b8;
  --vp-c-text-3: #64748b;
}
</style>
