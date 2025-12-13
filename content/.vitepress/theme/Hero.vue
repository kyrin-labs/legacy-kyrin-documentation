<script setup lang="ts"></script>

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
      <!-- Title -->
      <h1 class="hero-title">
        <span class="hero-title-text">Kyrin Framework</span>
      </h1>

      <!-- Subtitle -->
      <p class="hero-subtitle">Modernize Framework For TypeScript with Bun</p>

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
        <code class="install-code">coming soon...</code>
      </div>

      <!-- Features -->
      <div class="hero-features">
        <div class="feature-card">
          <div class="feature-icon">⚡</div>
          <h3 class="feature-title">High Performance</h3>
          <p class="feature-desc">
            Built on Bun runtime for blazing fast execution and minimal
            overhead.
          </p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🛡️</div>
          <h3 class="feature-title">Type Safety</h3>
          <p class="feature-desc">
            First-class TypeScript support with full type inference and
            validation.
          </p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">🧩</div>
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
