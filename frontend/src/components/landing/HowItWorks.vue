<script setup lang="ts">
// Os 3 passos são fixos em código — conteúdo editorial, não de dados.
// Se precisar torná-los editáveis via CMS no futuro, basta adicionar
// um campo "steps" no seed e passar como props aqui.

const steps = [
  {
    number: "01",
    title: "Cadastre-se",
    description: "Preencha o formulário com dados sobre sua audiência e modelo de monetização.",
  },
  {
    number: "02",
    title: "Receba seu link",
    description: "Um link rastreável único é gerado automaticamente para você compartilhar.",
  },
  {
    number: "03",
    title: "Acompanhe os dados",
    description: "Veja em tempo real cliques, conversões e o desempenho da sua audiência.",
  },
];
</script>

<template>
  <section class="how">
    <h2 class="how__title">Como funciona</h2>

    <div class="how__steps">
      <div v-for="step in steps" :key="step.number" class="how__step">
        <span class="how__number">{{ step.number }}</span>
        <h3 class="how__step-title">{{ step.title }}</h3>
        <p class="how__step-desc">{{ step.description }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how {
  padding: 4rem 1.5rem;
  text-align: center;
}

.how__title {
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 3rem;
}

.how__steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.how__step {
  padding: 1.5rem;
}

.how__number {
  display: block;
  font-size: 2.5rem;
  font-weight: 800;
  opacity: 0.15;
  margin-bottom: 0.75rem;
  line-height: 1;
}

.how__step-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.how__step-desc {
  font-size: 0.9rem;
  opacity: 0.65;
  line-height: 1.6;
}
</style>
