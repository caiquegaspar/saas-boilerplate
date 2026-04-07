<script setup lang="ts">
// Mockup estático do dashboard — prova implícita de que o produto existe.
// Mostra a interface do painel admin com dados plausíveis.
// Nenhum dado real é exibido aqui.
</script>

<template>
  <section class="mockup-section">
    <div class="container">
      <div class="mockup-section__header">
        <span class="label">Painel de controle</span>
        <h2 class="mockup-section__title">Seus dados, em tempo real</h2>
        <p class="mockup-section__sub">
          Cada clique, cada visualização, cada conversão — registrado e analisado.
        </p>
      </div>

      <!-- Dashboard mockup -->
      <div class="mockup">
        <!-- Barra superior -->
        <div class="mockup__topbar">
          <div class="mockup__topbar-left">
            <span class="mockup__logo">NEXUS</span>
            <span class="mockup__sep" />
            <span class="mockup__page">Dashboard</span>
          </div>
          <div class="mockup__topbar-right">
            <span class="mockup__badge">Ao vivo</span>
          </div>
        </div>

        <div class="mockup__body">
          <!-- Sidebar -->
          <nav class="mockup__sidebar">
            <div class="mockup__nav-item mockup__nav-item--active">
              <div class="mockup__nav-icon" />
              <span>Visão geral</span>
            </div>
            <div class="mockup__nav-item">
              <div class="mockup__nav-icon" />
              <span>Creators</span>
            </div>
            <div class="mockup__nav-item">
              <div class="mockup__nav-icon" />
              <span>Tracking</span>
            </div>
            <div class="mockup__nav-item">
              <div class="mockup__nav-icon" />
              <span>Conversões</span>
            </div>
          </nav>

          <!-- Conteúdo principal -->
          <main class="mockup__content">
            <!-- Cards de métricas -->
            <div class="mockup__cards">
              <div class="mockup__card">
                <span class="mockup__card-label">Creators ativos</span>
                <span class="mockup__card-value">287</span>
                <span class="mockup__card-delta mockup__card-delta--up">+12 esta semana</span>
              </div>
              <div class="mockup__card">
                <span class="mockup__card-label">Visualizações</span>
                <span class="mockup__card-value">14.3k</span>
                <span class="mockup__card-delta mockup__card-delta--up">+8.4%</span>
              </div>
              <div class="mockup__card">
                <span class="mockup__card-label">Conversões</span>
                <span class="mockup__card-value">3.291</span>
                <span class="mockup__card-delta mockup__card-delta--up">+23%</span>
              </div>
              <div class="mockup__card mockup__card--accent">
                <span class="mockup__card-label">Taxa de conversão</span>
                <span class="mockup__card-value">23.0%</span>
                <span class="mockup__card-delta mockup__card-delta--up">↑ acima da média</span>
              </div>
            </div>

            <!-- Gráfico simulado + tabela -->
            <div class="mockup__row">
              <!-- Gráfico de barras -->
              <div class="mockup__chart">
                <div class="mockup__chart-header">
                  <span class="mockup__chart-title">Conversões por dia</span>
                  <span class="mockup__chart-range">Últimos 7 dias</span>
                </div>
                <div class="mockup__bars">
                  <div class="mockup__bar-col">
                    <div class="mockup__bar" style="height: 45%" />
                    <span class="mockup__bar-label">Seg</span>
                  </div>
                  <div class="mockup__bar-col">
                    <div class="mockup__bar" style="height: 62%" />
                    <span class="mockup__bar-label">Ter</span>
                  </div>
                  <div class="mockup__bar-col">
                    <div class="mockup__bar" style="height: 38%" />
                    <span class="mockup__bar-label">Qua</span>
                  </div>
                  <div class="mockup__bar-col">
                    <div class="mockup__bar" style="height: 78%" />
                    <span class="mockup__bar-label">Qui</span>
                  </div>
                  <div class="mockup__bar-col">
                    <div class="mockup__bar mockup__bar--accent" style="height: 91%" />
                    <span class="mockup__bar-label">Sex</span>
                  </div>
                  <div class="mockup__bar-col">
                    <div class="mockup__bar" style="height: 54%" />
                    <span class="mockup__bar-label">Sáb</span>
                  </div>
                  <div class="mockup__bar-col">
                    <div class="mockup__bar" style="height: 67%" />
                    <span class="mockup__bar-label">Dom</span>
                  </div>
                </div>
              </div>

              <!-- Mini tabela de top creators -->
              <div class="mockup__table">
                <div class="mockup__table-header">
                  <span>Top creators</span>
                </div>
                <div class="mockup__table-row" v-for="row in rows" :key="row.name">
                  <div class="mockup__table-avatar" />
                  <div class="mockup__table-info">
                    <span class="mockup__table-name">{{ row.name }}</span>
                    <span class="mockup__table-meta">{{ row.niche }}</span>
                  </div>
                  <span class="mockup__table-conv">{{ row.conv }}</span>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      <!-- Caption abaixo do mockup -->
      <p class="mockup-section__caption">
        Dados fictícios para fins ilustrativos. Sua operação real aparece aqui.
      </p>
    </div>
  </section>
</template>

<script lang="ts">
export default {
  data() {
    return {
      rows: [
        { name: "Ana Rodrigues", niche: "fitness", conv: "142" },
        { name: "Lucas Melo", niche: "finanças", conv: "118" },
        { name: "Carol Dias", niche: "tecnologia", conv: "97" },
        { name: "Pedro Costa", niche: "educação", conv: "84" },
      ],
    };
  },
};
</script>

<style scoped>
.mockup-section {
  padding: var(--section-padding) 0;
}

.mockup-section__header {
  text-align: center;
  margin-bottom: 3.5rem;
}

.mockup-section__header .label {
  display: block;
  margin-bottom: 1rem;
}

.mockup-section__title {
  font-size: clamp(1.75rem, 4vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  margin-bottom: 0.875rem;
}

.mockup-section__sub {
  font-size: 1rem;
  color: var(--color-text-muted);
  max-width: 440px;
  margin: 0 auto;
  font-weight: 300;
}

/* ─── Dashboard mockup ───────────────────────────────────────────────────── */

.mockup {
  border: 1px solid var(--color-border-mid);
  border-radius: 12px;
  overflow: hidden;
  background: var(--color-surface);
  box-shadow: 0 0 80px rgba(109, 40, 217, 0.08);
}

/* Topbar */
.mockup__topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.875rem 1.25rem;
  background: var(--color-black);
  border-bottom: 1px solid var(--color-border);
}

.mockup__topbar-left {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.mockup__logo {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--color-text);
}

.mockup__sep {
  width: 1px;
  height: 14px;
  background: var(--color-border-mid);
}

.mockup__page {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.mockup__badge {
  display: flex;
  align-items: center;
  gap: 0.375rem;
  font-size: 0.6875rem;
  font-weight: 500;
  color: #10b981;
  padding: 0.25rem 0.625rem;
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.2);
  border-radius: 99px;
}

.mockup__badge::before {
  content: "";
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #10b981;
}

/* Body */
.mockup__body {
  display: grid;
  grid-template-columns: 160px 1fr;
  min-height: 420px;
}

/* Sidebar */
.mockup__sidebar {
  padding: 1rem 0.75rem;
  border-right: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mockup__nav-item {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.5rem 0.75rem;
  border-radius: 6px;
  font-size: 0.75rem;
  color: var(--color-text-muted);
  cursor: default;
}

.mockup__nav-item--active {
  background: var(--color-accent-dim);
  color: var(--color-text);
}

.mockup__nav-icon {
  width: 14px;
  height: 14px;
  border-radius: 3px;
  background: var(--color-surface-3);
}

.mockup__nav-item--active .mockup__nav-icon {
  background: var(--color-accent);
}

/* Content */
.mockup__content {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

/* Cards */
.mockup__cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
}

.mockup__card {
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.mockup__card--accent {
  border-color: rgba(109, 40, 217, 0.3);
  background: var(--color-accent-dim);
}

.mockup__card-label {
  font-size: 0.6875rem;
  color: var(--color-text-muted);
}

.mockup__card-value {
  font-size: 1.375rem;
  font-weight: 600;
  letter-spacing: -0.03em;
  color: var(--color-text);
}

.mockup__card-delta {
  font-size: 0.6875rem;
}

.mockup__card-delta--up {
  color: #10b981;
}

/* Row chart + table */
.mockup__row {
  display: grid;
  grid-template-columns: 1fr 220px;
  gap: 0.75rem;
}

/* Gráfico */
.mockup__chart {
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 1rem;
}

.mockup__chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.mockup__chart-title {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--color-text);
}

.mockup__chart-range {
  font-size: 0.6875rem;
  color: var(--color-text-muted);
}

.mockup__bars {
  display: flex;
  align-items: flex-end;
  gap: 0.5rem;
  height: 100px;
}

.mockup__bar-col {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.375rem;
  height: 100%;
  justify-content: flex-end;
}

.mockup__bar {
  width: 100%;
  background: var(--color-surface-3);
  border-radius: 3px 3px 0 0;
  transition: background 0.15s;
}

.mockup__bar--accent {
  background: var(--color-accent);
}

.mockup__bar-label {
  font-size: 0.625rem;
  color: var(--color-text-muted);
}

/* Tabela */
.mockup__table {
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  overflow: hidden;
}

.mockup__table-header {
  padding: 0.75rem 0.875rem;
  border-bottom: 1px solid var(--color-border);
  font-size: 0.75rem;
  font-weight: 500;
}

.mockup__table-row {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.625rem 0.875rem;
  border-bottom: 1px solid var(--color-border);
}

.mockup__table-row:last-child {
  border-bottom: none;
}

.mockup__table-avatar {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--color-surface-3);
  flex-shrink: 0;
}

.mockup__table-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
}

.mockup__table-name {
  font-size: 0.6875rem;
  font-weight: 500;
  color: var(--color-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mockup__table-meta {
  font-size: 0.625rem;
  color: var(--color-text-muted);
}

.mockup__table-conv {
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--color-accent);
}

/* Caption */
.mockup-section__caption {
  text-align: center;
  margin-top: 1.25rem;
  font-size: 0.75rem;
  color: var(--color-text-subtle);
}

/* Responsive */
@media (max-width: 768px) {
  .mockup__body {
    grid-template-columns: 1fr;
  }
  .mockup__sidebar {
    display: none;
  }
  .mockup__cards {
    grid-template-columns: repeat(2, 1fr);
  }
  .mockup__row {
    grid-template-columns: 1fr;
  }
  .mockup__table {
    display: none;
  }
}
</style>
