<script setup lang="ts">
</script>

<template>
  <section class="hero-section">
    <!-- Animated Background -->
    <div class="hero-bg">
      <!-- Light theme orbs -->
      <div class="orb orb-light orb-1"></div>
      <div class="orb orb-light orb-2"></div>

      <!-- Dark theme orbs -->
      <div class="orb orb-dark orb-1"></div>
      <div class="orb orb-dark orb-2"></div>

      <!-- Grid Pattern -->
      <div class="grid-pattern"></div>
    </div>

    <!-- Hero Content -->
    <div class="hero-content">
      <!-- Qilin Icon -->
      <div class="hero-icon-wrapper">
        <div class="hero-icon-glow"></div>
        <div class="hero-icon">
          <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Body - rounded -->
            <path d="M8 15L16 12L24 15L24 25L16 30L8 25Z" fill="#38bdf8"/>
            <!-- Body shine -->
            <path d="M9 16L16 13L21 15L21 21L16 24L11 21Z" fill="rgba(255,255,255,0.25)"/>
            <!-- Horns -->
            <path d="M11 8L11 15" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M21 8L21 15" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/>
            <!-- Horn shine -->
            <path d="M10 9L10 13" stroke="white" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
            <path d="M22 9L22 13" stroke="white" stroke-width="1" stroke-linecap="round" opacity="0.5"/>
            <!-- Face - larger -->
            <path d="M10 16L16 14L22 16L22 24L16 27L10 24Z" fill="white"/>
            <!-- Face shine -->
            <path d="M12 17L16 15L18 16" fill="rgba(255,255,255,0.6)"/>
            <!-- Eyes -->
            <circle cx="12" cy="18" r="2" fill="#2563eb"/>
            <circle cx="20" cy="18" r="2" fill="#2563eb"/>
            <!-- Eye shine -->
            <circle cx="11.4" cy="17.4" r="0.7" fill="white" opacity="0.7"/>
            <circle cx="19.4" cy="17.4" r="0.7" fill="white" opacity="0.7"/>
            <!-- Angry eyebrows -->
            <path d="M9 15L12 17" stroke="#2563eb" stroke-width="1.8" stroke-linecap="round"/>
            <path d="M23 15L20 17" stroke="#2563eb" stroke-width="1.8" stroke-linecap="round"/>
            <!-- Blush cheeks -->
            <circle cx="9" cy="21" r="1.4" fill="#fca5a5" opacity="0.4"/>
            <circle cx="23" cy="21" r="1.4" fill="#fca5a5" opacity="0.4"/>
          </svg>
        </div>
      </div>

      <!-- Title -->
      <h1 class="hero-title">
        <span class="hero-title-text">Kyrin Framework</span>
      </h1>

      <!-- Subtitle -->
      <p class="hero-subtitle">A simple, fast web framework for Bun</p>

      <!-- Project status: end-of-life -->
      <section class="hero-eol" role="note" aria-label="Project status">
        <div class="hero-eol-head">
          <span class="hero-eol-badge">End of life</span>
          <h2 class="hero-eol-title">Kyrin 0.0.x is no longer developed</h2>
        </div>
        <p class="hero-eol-lead">
          Only fixes for &ldquo;cannot install / cannot run&rdquo; land on this
          line. There is no migration target and no replacement release.
        </p>
        <ul class="hero-eol-list">
          <li>
            <span class="hero-eol-key">Status</span>
            <span class="hero-eol-val">
              <code>0.0.1-experimental.16</code> is published on npm — dist-tags
              <code>latest</code> and <code>legacy</code> both point to it
            </span>
          </li>
          <li>
            <span class="hero-eol-key">Install</span>
            <span class="hero-eol-val">
              <code>bun add kyrin@0.0.1-experimental.16</code>
              <span class="hero-eol-or">or</span>
              <code>kyrin@legacy</code>
            </span>
          </li>
          <li>
            <span class="hero-eol-key">Avoid</span>
            <span class="hero-eol-val">
              <code>0.0.1-experimental.15</code> and older — the scaffold they
              generate is broken
            </span>
          </li>
          <li>
            <span class="hero-eol-key">Source</span>
            <span class="hero-eol-val">
              branch
              <a
                href="https://github.com/kyrin-labs/legacy-kyrin/tree/legacy/v0"
                target="_blank"
                rel="noreferrer"
                >legacy/v0</a
              >
              and the
              <code>v0.0.1-experimental.*</code> tags
            </span>
          </li>
        </ul>
      </section>

      <!-- Actions -->
      <div class="hero-actions">
        <a href="/docs/getting-started/why-kyrin" class="btn btn-primary">
          <span>Get Started</span>
          <svg
            class="btn-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </a>
        <a
          href="https://github.com/kyrinjs/Kyrin"
          target="_blank"
          class="btn btn-secondary"
        >
          <svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"
            />
          </svg>
          <span>GitHub</span>
        </a>
      </div>

      <!-- Quick Install / Coming Soon -->
      <div class="hero-install">
        <span class="install-prompt">$</span>
        <code class="install-code">bunx kyrin spawn my-project</code>
      </div>

      <!-- Features -->
      <div class="hero-features">
        <div class="feature-card">
          <div class="feature-icon icon-performance">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>
          <h3 class="feature-title">High Performance</h3>
          <p class="feature-desc">
            Built on Bun runtime for blazing fast execution and minimal
            overhead.
          </p>
        </div>
        <div class="feature-card">
          <div class="feature-icon icon-safety">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <h3 class="feature-title">Type Safety</h3>
          <p class="feature-desc">
            First-class TypeScript support with full type inference and
            validation.
          </p>
        </div>
        <div class="feature-card">
          <div class="feature-icon icon-modular">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"/>
              <rect x="14" y="3" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/>
            </svg>
          </div>
          <h3 class="feature-title">Modular Design</h3>
          <p class="feature-desc">
            Use only what you need. Flexible architecture that scales with your
            project.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Hero Section */
.hero-section {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
}

/* Background */
.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

/* Orbs */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  animation: pulse 4s ease-in-out infinite;
}

.orb-light {
  display: block;
}
.dark .orb-light {
  display: none;
}

.orb-dark {
  display: none;
}
.dark .orb-dark {
  display: block;
}

.orb-1 {
  width: 600px;
  height: 600px;
  top: -200px;
  left: -100px;
}
.orb-light.orb-1 {
  background: rgba(96, 165, 250, 0.2);
}
.orb-dark.orb-1 {
  background: #3b82f6;
  opacity: 0.3;
}

.orb-2 {
  width: 400px;
  height: 400px;
  top: 50%;
  right: -100px;
}
.orb-light.orb-2 {
  background: rgba(103, 232, 249, 0.2);
}
.orb-dark.orb-2 {
  background: #06b6d4;
  opacity: 0.3;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.05);
  }
}

/* Grid Pattern */
.grid-pattern {
  position: absolute;
  inset: 0;
  opacity: 0.2;
  background-image: linear-gradient(
      rgba(59, 130, 246, 0.1) 1px,
      transparent 1px
    ),
    linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px);
  background-size: 60px 60px;
}

/* Hero Content */
.hero-content {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 5rem 1.5rem;
  text-align: center;
}

/* Qilin Icon */
.hero-icon-wrapper {
  position: relative;
  margin-bottom: 1.5rem;
}

.hero-icon-glow {
  position: absolute;
  inset: -20px;
  background: radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, transparent 70%);
  border-radius: 50%;
  animation: pulse-glow 2s ease-in-out infinite;
}

.hero-icon {
  position: relative;
  width: 180px;
  height: 180px;
  animation: float 3s ease-in-out infinite;
  filter: drop-shadow(0 10px 20px rgba(56, 189, 248, 0.3));
  transition: all 0.3s ease;
  cursor: pointer;
}

.hero-icon:hover {
  filter: drop-shadow(0 15px 30px rgba(56, 189, 248, 0.5));
  transform: scale(1.05);
}

.hero-icon svg {
  width: 100%;
  height: 100%;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

@keyframes pulse-glow {
  0%, 100% {
    opacity: 0.5;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.1);
  }
}

/* Title */
.hero-title {
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
}

@media (min-width: 768px) {
  .hero-title {
    font-size: 4.5rem;
  }
}

.hero-title-text {
  background: linear-gradient(to right, #3b82f6, #06b6d4);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Subtitle */
.hero-subtitle {
  font-size: 1.125rem;
  color: #64748b;
  margin-bottom: 3rem;
  max-width: 36rem;
}

@media (min-width: 768px) {
  .hero-subtitle {
    font-size: 1.25rem;
  }
}

.dark .hero-subtitle {
  color: #94a3b8;
}

/* Actions */
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.75rem;
  border-radius: 0.75rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
}

.btn-icon {
  width: 1.25rem;
  height: 1.25rem;
}

.btn-primary {
  color: white;
  background: linear-gradient(to right, #3b82f6, #06b6d4);
  box-shadow: 0 10px 40px rgba(59, 130, 246, 0.25);
}

.btn-primary:hover {
  box-shadow: 0 10px 40px rgba(59, 130, 246, 0.4);
  transform: translateY(-4px);
}

.btn-secondary {
  color: #334155;
  border: 1px solid #e2e8f0;
  background: rgba(255, 255, 255, 0.5);
}

.dark .btn-secondary {
  color: #e2e8f0;
  border-color: #334155;
  background: rgba(30, 41, 59, 0.5);
}

.btn-secondary:hover {
  border-color: #3b82f6;
  background: rgba(59, 130, 246, 0.1);
}

/* Install Box / Coming Soon */
.hero-install {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1.25rem;
  border-radius: 0.75rem;
  border: 1px solid #e2e8f0;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(8px);
}

.dark .hero-install {
  border-color: #334155;
  background: rgba(15, 23, 42, 0.8);
}

.install-prompt {
  color: #22c55e;
  font-weight: 600;
  font-family: "JetBrains Mono", monospace;
}

.dark .install-prompt {
  color: #4ade80;
}

.install-code {
  font-family: "JetBrains Mono", monospace;
  color: #334155;
}

.dark .install-code {
  color: #e2e8f0;
}

/* Project status note - matches feature cards and install box styling */
/* =========================================================
   End-of-life card (replaces the old dismissible note)
   ========================================================= */
.hero-eol {
  width: 100%;
  max-width: 46rem;
  margin: 0.5rem auto 2.25rem;
  padding: 1.25rem 1.5rem;
  border-radius: 0.875rem;
  border: 1px solid rgba(245, 158, 11, 0.45);
  border-left: 4px solid #f59e0b;
  background: #fffbeb;
  box-shadow: 0 6px 24px rgba(120, 53, 15, 0.07);
  text-align: left;
}

.dark .hero-eol {
  background: rgba(245, 158, 11, 0.08);
  border-color: rgba(245, 158, 11, 0.35);
  border-left-color: #fbbf24;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.25);
}

.hero-eol-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.625rem;
  margin-bottom: 0.5rem;
}

.hero-eol-badge {
  flex-shrink: 0;
  padding: 0.125rem 0.5rem;
  border-radius: 999px;
  background: #f59e0b;
  color: #1f1300;
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.hero-eol-title {
  margin: 0;
  padding: 0;
  border: none;
  font-size: 1.0625rem;
  font-weight: 700;
  line-height: 1.35;
  color: #7c2d12;
}

.dark .hero-eol-title {
  color: #fcd34d;
}

.hero-eol-lead {
  margin: 0 0 0.875rem;
  font-size: 0.9375rem;
  line-height: 1.6;
  color: #57534e;
}

.dark .hero-eol-lead {
  color: #cbd5e1;
}

.hero-eol-list {
  display: grid;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.hero-eol-list li {
  display: grid;
  grid-template-columns: 4.25rem 1fr;
  gap: 0.75rem;
  align-items: baseline;
  font-size: 0.875rem;
  line-height: 1.6;
}

.hero-eol-key {
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #a16207;
}

.dark .hero-eol-key {
  color: #fbbf24;
}

.hero-eol-val {
  color: #44403c;
  min-width: 0;
  word-break: break-word;
}

.dark .hero-eol-val {
  color: #e2e8f0;
}

.hero-eol code {
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
  background: rgba(120, 53, 15, 0.1);
  color: inherit;
  white-space: nowrap;
}

.dark .hero-eol code {
  background: rgba(253, 230, 138, 0.14);
}

.hero-eol-or {
  margin: 0 0.25rem;
  opacity: 0.6;
}

.hero-eol-val a {
  color: #b45309;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.dark .hero-eol-val a {
  color: #fbbf24;
}

@media (max-width: 640px) {
  .hero-eol {
    padding: 1rem 1.125rem;
    margin-bottom: 1.75rem;
  }

  .hero-eol-list li {
    grid-template-columns: 1fr;
    gap: 0.125rem;
  }

  .hero-eol code {
    white-space: normal;
  }
}

/* Feature Cards */
.hero-features {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 1.5rem;
  margin-top: 4rem;
  max-width: 64rem;
  width: 100%;
  padding: 0 1rem;
}

@media (min-width: 640px) {
  .hero-features {
    grid-template-columns: repeat(3, 1fr);
  }
}

.feature-card {
  padding: 1.5rem;
  border-radius: 1rem;
  border: 1px solid #e2e8f0;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(8px);
  text-align: center;
  transition: all 0.3s ease;
}

.dark .feature-card {
  border-color: #334155;
  background: rgba(30, 41, 59, 0.5);
}

.feature-card:hover {
  border-color: #3b82f6;
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(59, 130, 246, 0.15);
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.feature-icon svg {
  width: 100%;
  height: 100%;
}

.icon-performance {
  color: #f59e0b;
}

.icon-safety {
  color: #22c55e;
}

.icon-modular {
  color: #8b5cf6;
}

.feature-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.5rem 0;
}

.dark .feature-title {
  color: #f1f5f9;
}

.feature-desc {
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.6;
  margin: 0;
}

.dark .feature-desc {
  color: #94a3b8;
}
</style>
