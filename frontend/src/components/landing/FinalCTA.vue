<script setup lang="ts">
withDefaults(
  defineProps<{
    headline?: string;
    cta?: string;
  }>(),
  {
    headline: "Pronto para operar\ncom dados reais?",
    cta: "Iniciar operação",
  },
);
</script>

<template>
  <section class="final">
    <div class="container">
      <div class="final__inner">
        <div class="final__content">
          <span class="label">Acesso</span>
          <h2 class="final__headline">{{ headline }}</h2>
          <p class="final__sub">
            Vagas limitadas. A plataforma opera com capacidade controlada para garantir qualidade de
            dados e resultado para cada creator.
          </p>
          <a href="/cadastro" class="final__cta">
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
        </div>

        <div class="final__side">
          <div class="final__stat">
            <span class="final__stat-value">22 dias</span>
            <span class="final__stat-label">para estar operando</span>
          </div>
          <div class="final__sep" />
          <div class="final__stat">
            <span class="final__stat-value">100%</span>
            <span class="final__stat-label">orientado a dados reais</span>
          </div>
          <div class="final__sep" />
          <div class="final__stat">
            <span class="final__stat-value">Zero</span>
            <span class="final__stat-label">achismo envolvido</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.final {
  padding: var(--section-padding) 0;
  border-top: 1px solid var(--color-border);
}

.final__inner {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 5rem;
  align-items: center;
}

.final__content .label {
  display: block;
  margin-bottom: 1rem;
}

.final__headline {
  font-size: clamp(2rem, 4vw, 3.25rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.05;
  margin-bottom: 1.25rem;
  white-space: pre-line;
}

.final__sub {
  font-size: 0.9375rem;
  color: var(--color-text-muted);
  line-height: 1.65;
  font-weight: 300;
  max-width: 440px;
  margin-bottom: 2.5rem;
}

.final__cta {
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
}

.final__cta:hover {
  background: var(--color-accent-hover);
  transform: translateY(-1px);
}

/* Side stats */
.final__side {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.final__stat {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.final__stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  letter-spacing: -0.03em;
}

.final__stat-label {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
}

.final__sep {
  width: 100%;
  height: 1px;
  background: var(--color-border);
}

@media (max-width: 768px) {
  .final__inner {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }
}
</style>
