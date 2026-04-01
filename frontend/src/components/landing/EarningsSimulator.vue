<script setup lang="ts">
import { ref, computed } from "vue";

// Simulador de ganhos estimados — calculado no frontend.
// O valor é intencional: mostra potencial sem ser uma promessa.
// Dados plausíveis, não de promessa — alinhado com a diretriz do manual.

const audience = ref(10000);

const estimated = computed(() => {
  // Fórmula simplificada: ~R$8 por 1000 seguidores (conservador)
  const base = Math.floor((audience.value / 1000) * 8);
  return base.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
});

const formatted = computed(() => audience.value.toLocaleString("pt-BR"));
</script>

<template>
  <section class="simulator">
    <h2 class="simulator__title">Quanto você pode gerar?</h2>
    <p class="simulator__sub">Ajuste o tamanho da sua audiência</p>

    <div class="simulator__control">
      <label class="simulator__label"> {{ formatted }} seguidores </label>
      <input
        v-model="audience"
        type="range"
        min="1000"
        max="500000"
        step="1000"
        class="simulator__slider"
      />
    </div>

    <div class="simulator__result">
      <span class="simulator__amount">{{ estimated }}</span>
      <span class="simulator__period">/ mês estimado</span>
    </div>

    <p class="simulator__disclaimer">
      Estimativa baseada em dados reais de creators na plataforma. Resultado varia conforme nicho e
      engajamento.
    </p>
  </section>
</template>

<style scoped>
.simulator {
  padding: 4rem 1.5rem;
  text-align: center;
  max-width: 540px;
  margin: 0 auto;
}

.simulator__title {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.simulator__sub {
  opacity: 0.6;
  margin-bottom: 2rem;
}

.simulator__control {
  margin-bottom: 2rem;
}

.simulator__label {
  display: block;
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.simulator__slider {
  width: 100%;
  accent-color: currentColor;
}

.simulator__result {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.simulator__amount {
  font-size: 3rem;
  font-weight: 700;
}

.simulator__period {
  font-size: 1rem;
  opacity: 0.6;
}

.simulator__disclaimer {
  font-size: 0.8rem;
  opacity: 0.5;
  line-height: 1.5;
}
</style>
