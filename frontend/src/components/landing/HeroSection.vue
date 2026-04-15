<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow?: string;
    status?: string;
    headline?: string;
    subheadline?: string;
    cta?: string;
    note?: string;
    metric1Value?: string;
    metric1Label?: string;
    metric2Value?: string;
    metric2Label?: string;
    metric3Value?: string;
    metric3Label?: string;
  }>(),
  {
    headline: "Audience monetization.\nWith real data.",
    cta: "Start Operation",
  },
);
</script>

<template>
  <section class="hero">
    <div class="hero__grid" aria-hidden="true" />
    <div class="container hero__container">
      <div class="hero__eyebrow">
        <span class="label">{{ eyebrow || "Monetization System" }}</span>
        <span class="hero__status">
          <span class="hero__dot" />{{ status || "Restricted Access" }}</span
        >
      </div>

      <h1 class="hero__headline">
        <template v-for="(line, i) in (headline || '').split('\n')" :key="i">
          {{ line }}<br v-if="i < (headline || '').split('\n').length - 1" />
        </template>
      </h1>

      <p class="hero__sub">{{ subheadline }}</p>

      <div class="hero__actions">
        <a href="/cadastro" class="hero__cta">
          {{ cta }}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </a>
        <span class="hero__note">{{ note }}</span>
      </div>

      <div class="hero__metrics">
        <div class="hero__metric">
          <span class="hero__metric-value">{{ metric1Value }}</span>
          <span class="hero__metric-label">{{ metric1Label }}</span>
        </div>
        <div class="hero__metric-sep" />
        <div class="hero__metric">
          <span class="hero__metric-value">{{ metric2Value }}</span>
          <span class="hero__metric-label">{{ metric2Label }}</span>
        </div>
        <div class="hero__metric-sep" />
        <div class="hero__metric">
          <span class="hero__metric-value">{{ metric3Value }}</span>
          <span class="hero__metric-label">{{ metric3Label }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: var(--section-padding) 0;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

.hero__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--color-border) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-border) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%);
  pointer-events: none;
}

.hero__container {
  position: relative;
  z-index: 1;
}

.hero__eyebrow {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.hero__status {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.hero__dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.4;
  }
}

.hero__headline {
  font-size: clamp(2.75rem, 7vw, 5.5rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.03em;
  color: var(--color-text);
  margin-bottom: 1.75rem;
  max-width: 820px;
}

.hero__sub {
  font-size: clamp(1rem, 1.5vw, 1.125rem);
  color: var(--color-text-muted);
  max-width: 520px;
  line-height: 1.7;
  margin-bottom: 3rem;
  font-weight: 300;
}

.hero__actions {
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 5rem;
  flex-wrap: wrap;
}

.hero__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.875rem 2rem;
  background: var(--color-accent);
  color: #fff;
  border-radius: 6px;
  font-size: 0.9375rem;
  font-weight: 500;
  text-decoration: none;
  transition:
    background 0.15s,
    transform 0.15s;
  letter-spacing: -0.01em;
}

.hero__cta:hover {
  background: var(--color-accent-hover);
  transform: translateY(-1px);
}

.hero__note {
  font-size: 0.8125rem;
  color: var(--color-text-subtle);
  font-style: italic;
}

/* Métricas */
.hero__metrics {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 1.75rem 2rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  width: fit-content;
  flex-wrap: wrap;
}

.hero__metric {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.hero__metric-value {
  font-size: 1.5rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--color-text);
}

.hero__metric-label {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.hero__metric-sep {
  width: 1px;
  height: 36px;
  background: var(--color-border-mid);
}

@media (max-width: 640px) {
  .hero__metric-sep {
    display: none;
  }
  .hero__metrics {
    gap: 1.5rem;
  }
}
</style>
