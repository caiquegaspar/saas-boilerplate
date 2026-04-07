<script setup lang="ts">
import { type Component } from "vue";
import { useLanding } from "@/composables/useLanding";
import { useTracking } from "@/composables/useTracking";

import HeroSection from "@/components/landing/HeroSection.vue";
import DashboardMockup from "@/components/landing/DashboardMockup.vue";
import EarningsSimulator from "@/components/landing/EarningsSimulator.vue";
import HowItWorks from "@/components/landing/HowItWorks.vue";
import SocialProof from "@/components/landing/SocialProof.vue";
import FinalCTA from "@/components/landing/FinalCTA.vue";

useTracking();

const { sections, loading } = useLanding();

const componentMap: Record<string, Component> = {
  hero: HeroSection,
  dashboard_mockup: DashboardMockup,
  earnings_simulator: EarningsSimulator,
  how_it_works: HowItWorks,
  social_proof: SocialProof,
  final_cta: FinalCTA,
};

function resolveSection(type: string) {
  return componentMap[type] ?? null;
}
</script>

<template>
  <div v-if="loading" class="landing-loading" aria-label="Carregando">
    <div class="landing-loading__bar" />
  </div>

  <main v-else>
    <template v-for="section in sections" :key="section.type">
      <component
        v-if="resolveSection(section.type)"
        :is="resolveSection(section.type)"
        v-bind="section.data ?? {}"
      />
      {{ section }}
    </template>
  </main>
</template>

<style scoped>
.landing-loading {
  min-height: 100vh;
  display: flex;
  align-items: flex-start;
}

.landing-loading__bar {
  width: 100%;
  height: 2px;
  background: var(--color-accent);
  opacity: 0.4;
  animation: shimmer 1.2s ease-in-out infinite;
}

@keyframes shimmer {
  0%,
  100% {
    opacity: 0.2;
  }
  50% {
    opacity: 0.6;
  }
}
</style>
