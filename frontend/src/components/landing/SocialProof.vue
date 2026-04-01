<script setup lang="ts">
// Dados plausíveis — formato de dado, não de promessa.
// Quando tiver dados reais, substituir pelos valores reais do banco.
// Habilitar a seção via CMS: no seed, mudar "social_proof" para enabled: true.

withDefaults(
  defineProps<{
    creatorsCount?: number;
    conversionRate?: string;
    topNiche?: string;
  }>(),
  {
    creatorsCount: 287,
    conversionRate: "23%",
    topNiche: "fitness",
  },
);
</script>

<template>
  <section class="proof">
    <h2 class="proof__title">Creators já na plataforma</h2>

    <div class="proof__stats">
      <div class="proof__stat">
        <span class="proof__value">{{ creatorsCount }}</span>
        <span class="proof__label">creators cadastrados</span>
      </div>
      <div class="proof__stat">
        <span class="proof__value">{{ conversionRate }}</span>
        <span class="proof__label">taxa de conversão média</span>
      </div>
      <div class="proof__stat">
        <span class="proof__value">{{ topNiche }}</span>
        <span class="proof__label">nicho com maior performance</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.proof {
  padding: 4rem 1.5rem;
  text-align: center;
}

.proof__title {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 2.5rem;
}

.proof__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 2rem;
  max-width: 680px;
  margin: 0 auto;
}

.proof__stat {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.proof__value {
  font-size: 2.5rem;
  font-weight: 800;
  line-height: 1;
}

.proof__label {
  font-size: 0.85rem;
  opacity: 0.6;
}
</style>
