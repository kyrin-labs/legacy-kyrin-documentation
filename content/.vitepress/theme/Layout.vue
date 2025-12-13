<script setup lang="ts">
import { useData } from "vitepress";
import DefaultTheme from "vitepress/theme";
import Hero from "./Hero.vue";

const { Layout } = DefaultTheme;
const { frontmatter } = useData();
</script>

<template>
  <Layout>
    <template #home-hero-before>
      <Hero />
    </template>
  </Layout>
</template>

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
