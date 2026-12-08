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
      <div class="legacy-banner" role="note" aria-label="Project status">
        <span class="legacy-banner-icon" aria-hidden>⚠</span>
        <span class="legacy-banner-text">
          <strong>Kyrin 0.0.x is end-of-life.</strong>
          <span class="legacy-banner-detail">
            Final release
            <code>kyrin@0.0.1-experimental.16</code> (or <code>kyrin@legacy</code>)
            — <code>0.0.1-experimental.15</code> and older ship a broken
            scaffold.
          </span>
        </span>
        <a class="legacy-banner-link" href="/docs/getting-started/getting-started">
          Details&nbsp;→
        </a>
      </div>
    </template>
    <template #home-hero-before>
      <Hero />
    </template>
  </Layout>
</template>

<style>
/* =========================================================
   Legacy / end-of-life banner
   VitePress reserves --vp-layout-top-height for exactly this:
   the fixed navbar, sidebar, aside and content all offset
   themselves by it. Without it the banner sits *behind* the
   fixed navbar (that was the bug).
   ========================================================= */
:root {
  --vp-layout-top-height: 42px;
}

.legacy-banner {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: calc(var(--vp-z-index-nav) + 1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  height: var(--vp-layout-top-height);
  padding: 0 1rem;
  box-sizing: border-box;
  font-size: 13px;
  line-height: 1.4;
  color: #7c2d12;
  background: #fde68a;
  border-bottom: 1px solid #f59e0b;
}

.dark .legacy-banner {
  color: #fde68a;
  background: rgba(245, 158, 11, 0.16);
  border-bottom-color: rgba(245, 158, 11, 0.45);
}

.legacy-banner-icon {
  flex-shrink: 0;
  font-size: 15px;
  line-height: 1;
}

.legacy-banner-text {
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.legacy-banner-text strong {
  font-weight: 700;
}

.legacy-banner-detail {
  opacity: 0.85;
}

.legacy-banner code {
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.95em;
  background: rgba(124, 45, 18, 0.12);
}

.dark .legacy-banner code {
  background: rgba(253, 230, 138, 0.16);
}

.legacy-banner-link {
  flex-shrink: 0;
  font-weight: 600;
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.legacy-banner-link:hover {
  opacity: 0.75;
}

/* On narrow screens drop the detail line, keep the headline + link */
@media (max-width: 767px) {
  .legacy-banner-detail {
    display: none;
  }
}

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
