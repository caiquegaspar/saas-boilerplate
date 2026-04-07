<script setup lang="ts">
const steps = [
  {
    number: "01",
    title: "Cadastre-se",
    description:
      "Preencha o diagnóstico. Cada campo é um dado que o sistema usa para calibrar sua operação.",
  },
  {
    number: "02",
    title: "Receba seu link",
    description: "Um link rastreável único é gerado. A partir daqui, nenhum clique se perde.",
  },
  {
    number: "03",
    title: "Execute com dados",
    description:
      "Veja em tempo real o que converte, de onde vem, e onde está o dinheiro da sua audiência.",
  },
];
</script>

<template>
  <section class="how">
    <div class="container">
      <div class="how__header">
        <span class="label">Processo</span>
        <h2 class="how__title">Três etapas. Zero achismo.</h2>
      </div>

      <div class="how__steps">
        <div v-for="(step, i) in steps" :key="step.number" class="how__step">
          <div class="how__step-header">
            <span class="how__number">{{ step.number }}</span>
            <div class="how__line" v-if="i < steps.length - 1" />
          </div>
          <h3 class="how__step-title">{{ step.title }}</h3>
          <p class="how__step-desc">{{ step.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how {
  padding: var(--section-padding) 0;
  border-top: 1px solid var(--color-border);
}

.how__header {
  margin-bottom: 4rem;
}

.how__header .label {
  display: block;
  margin-bottom: 1rem;
}

.how__title {
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  max-width: 480px;
}

.how__steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0;
}

.how__step {
  padding-right: 3rem;
}

.how__step-header {
  display: flex;
  align-items: center;
  margin-bottom: 1.5rem;
}

.how__number {
  font-size: 0.6875rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--color-accent);
  padding: 0.375rem 0.625rem;
  border: 1px solid rgba(109, 40, 217, 0.3);
  border-radius: 4px;
  flex-shrink: 0;
}

.how__line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, var(--color-border-mid), transparent);
  margin-left: 1rem;
}

.how__step-title {
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  margin-bottom: 0.75rem;
}

.how__step-desc {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  font-weight: 300;
}

@media (max-width: 768px) {
  .how__steps {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  .how__step {
    padding-right: 0;
  }

  .how__line {
    display: none;
  }
}
</style>
