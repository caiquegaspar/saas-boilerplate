<script setup lang="ts">
// Props injetadas diretamente do CMS via v-bind="section.data"
// Todos os campos têm fallback para garantir que o componente funciona
// mesmo que algum campo esteja faltando na configuração do CMS.
withDefaults(
  defineProps<{
    headline?: string;
    subheadline?: string;
    cta?: string;
  }>(),
  {
    headline: "Monetize sua audiência com estratégia",
    subheadline: "Descubra como creators estão gerando receita previsível",
    cta: "Quero participar",
  },
);
</script>

<template>
  <section class="hero">
    <div class="hero__content">
      <h1 class="hero__headline">{{ headline }}</h1>
      <p class="hero__subheadline">{{ subheadline }}</p>
      <a href="/cadastro" class="hero__cta">{{ cta }}</a>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 1.5rem;
  text-align: center;
}

.hero__content {
  max-width: 680px;
}

.hero__headline {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.25rem;
}

.hero__subheadline {
  font-size: clamp(1rem, 2vw, 1.25rem);
  opacity: 0.75;
  margin-bottom: 2.5rem;
  line-height: 1.6;
}

.hero__cta {
  display: inline-block;
  padding: 0.875rem 2.5rem;
  background: currentColor;
  border-radius: 0.5rem;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: opacity 0.15s;
}

.hero__cta:hover {
  opacity: 0.85;
}
</style>
