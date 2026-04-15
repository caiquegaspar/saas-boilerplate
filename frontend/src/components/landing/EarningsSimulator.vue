<script setup lang="ts">
import { ref, computed } from "vue";
withDefaults(
  defineProps<{
    label?: string;
    title?: string;
    desc?: string;
    audienceLabel?: string;
    revenueLabel?: string;
    periodLabel?: string;
    disclaimer?: string;
  }>(),
  {},
);

const audience = ref(50000);

const estimated = computed(() => {
  const base = Math.floor((audience.value / 1000) * 2);
  return base.toLocaleString("en-US", { style: "currency", currency: "USD" });
});
const formatted = computed(() =>
  audience.value >= 1000 ? (audience.value / 1000).toFixed(0) + "k" : audience.value.toString(),
);
</script>

<template>
  <section class="sim">
    <div class="container">
      <div class="sim__inner">
        <div class="sim__left">
          <span class="label">{{ label }}</span>
          <h2 class="sim__title">
            <template v-for="(line, i) in (title || '').split('\n')" :key="i">
              {{ line }}
              <br v-if="i < (title || '').split('\n').length - 1" />
            </template>
          </h2>
          <p class="sim__desc">{{ desc }}</p>
        </div>

        <div class="sim__right">
          <div class="sim__control">
            <div class="sim__control-header">
              <span class="sim__audience-label">{{ audienceLabel }}</span>
              <span class="sim__audience-value">{{ formatted }}</span>
            </div>
            <input
              v-model="audience"
              type="range"
              min="1000"
              max="500000"
              step="1000"
              class="sim__slider"
            />
            <div class="sim__scale">
              <span>1k</span>
              <span>250k</span>
              <span>500k</span>
            </div>
          </div>

          <div class="sim__output">
            <div class="sim__output-main">
              <span class="sim__output-label">{{ revenueLabel }}</span>
              <span class="sim__output-value">{{ estimated }}</span>
              <span class="sim__output-period">{{ periodLabel }}</span>
            </div>
            <p class="sim__disclaimer">{{ disclaimer }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.sim {
  padding: var(--section-padding) 0;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
}

.sim__inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;
}

.sim__left .label {
  display: block;
  margin-bottom: 1rem;
}

.sim__title {
  font-size: clamp(1.75rem, 3.5vw, 2.5rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
  margin-bottom: 1.25rem;
  white-space: pre-line;
}

.sim__desc {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  font-weight: 300;
}

.sim__right {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.sim__control {
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 1.5rem;
}

.sim__control-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.25rem;
}

.sim__audience-label {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.sim__audience-value {
  font-size: 0.9375rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.sim__slider {
  width: 100%;
  height: 2px;
  -webkit-appearance: none;
  appearance: none;
  background: var(--color-surface-3);
  border-radius: 2px;
  outline: none;
  cursor: pointer;
  margin-bottom: 0.75rem;
}

.sim__slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--color-accent);
  cursor: pointer;
  border: 2px solid var(--color-black);
  box-shadow: 0 0 0 3px var(--color-accent-glow);
  transition: box-shadow 0.15s;
}

.sim__slider::-webkit-slider-thumb:hover {
  box-shadow: 0 0 0 5px var(--color-accent-glow);
}

.sim__scale {
  display: flex;
  justify-content: space-between;
  font-size: 0.6875rem;
  color: var(--color-text-subtle);
}

.sim__output {
  background: var(--color-accent-dim);
  border: 1px solid rgba(109, 40, 217, 0.2);
  border-radius: 10px;
  padding: 1.5rem;
}

.sim__output-main {
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
  margin-bottom: 0.875rem;
  flex-wrap: wrap;
}

.sim__output-label {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  width: 100%;
  margin-bottom: 0.25rem;
}

.sim__output-value {
  font-size: 2.5rem;
  font-weight: 700;
  letter-spacing: -0.04em;
}

.sim__output-period {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
}

.sim__disclaimer {
  font-size: 0.75rem;
  color: var(--color-text-subtle);
  line-height: 1.5;
}

@media (max-width: 768px) {
  .sim__inner {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}
</style>
