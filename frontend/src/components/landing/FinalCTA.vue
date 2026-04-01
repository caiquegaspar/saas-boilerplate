<script setup lang="ts">
withDefaults(
  defineProps<{
    headline?: string;
    cta?: string;
  }>(),
  {
    headline: "Pronto para começar?",
    cta: "Fazer cadastro",
  },
);
</script>

<template>
  <section class="final-cta">
    <h2 class="final-cta__headline">{{ headline }}</h2>
    <a href="/cadastro" class="final-cta__btn">{{ cta }}</a>
  </section>
</template>

<style scoped>
.final-cta {
  padding: 5rem 1.5rem;
  text-align: center;
}

.final-cta__headline {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
}

.final-cta__btn {
  display: inline-block;
  padding: 1rem 3rem;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 1.1rem;
  text-decoration: none;
  background: currentColor;
  transition: opacity 0.15s;
}

.final-cta__btn:hover {
  opacity: 0.85;
}
</style>
