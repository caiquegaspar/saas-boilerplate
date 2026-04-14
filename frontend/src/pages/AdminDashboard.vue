<script setup lang="ts">
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useAdminStore } from "@/stores/admin";
import { useAuthStore } from "@/stores/auth";
import { useClipboard } from "@/composables/useClipboard";
import { analyticsService } from "@/services/analytics";
import { cmsService } from "@/services/cms";
import type { LandingConfig, UtmRow } from "@/types";

type Tab = "overview" | "creators" | "utm" | "cms";

const router = useRouter();
const admin = useAdminStore();
const auth = useAuthStore();
const { copy, copied } = useClipboard();

const activeTab = ref<Tab>("overview");
const utmData = ref([] as UtmRow[]);
const utmLoading = ref(false);
const utmError = ref<string | null>(null);

const landingConfig = ref<LandingConfig | null>(null);
const isSavingCms = ref(false);

async function fetchLandingConfig() {
  try {
    landingConfig.value = await cmsService.getLanding();
  } catch (e) {
    console.error(e);
  }
}

async function saveCms() {
  if (!landingConfig.value) return;
  isSavingCms.value = true;
  try {
    await cmsService.updateLanding(landingConfig.value.id, landingConfig.value.content);
    alert("Site atualizado com sucesso!");
  } catch (e) {
    alert("Erro ao atualizar o site." + (e instanceof Error ? e.message : ""));
  } finally {
    isSavingCms.value = false;
  }
}

async function fetchUtm() {
  utmLoading.value = true;
  utmError.value = null;
  try {
    utmData.value = await analyticsService.getUtmBreakdown();
  } catch {
    utmError.value = "Erro ao carregar dados UTM";
  } finally {
    utmLoading.value = false;
  }
}

function logout() {
  auth.logout();
  router.push("/login");
}

function refLink(refCode: string) {
  return `${window.location.origin}/cadastro?ref=${refCode}`;
}

function formatPct(value: number | undefined | string) {
  if (value === undefined || value === "—") return "—";
  return Number(value).toFixed(1) + "%";
}

onMounted(async () => {
  admin.fetchAll();
  await fetchUtm();
  await fetchLandingConfig();
});
</script>

<template>
  <div class="admin">
    <header class="admin__header">
      <span class="admin__logo">NEXUS</span>
      <nav class="admin__tabs">
        <button
          class="admin__tab"
          :class="{ 'admin__tab--active': activeTab === 'overview' }"
          @click="activeTab = 'overview'"
        >
          Visão geral
        </button>
        <button
          class="admin__tab"
          :class="{ 'admin__tab--active': activeTab === 'creators' }"
          @click="activeTab = 'creators'"
        >
          Creators
        </button>
        <button
          class="admin__tab"
          :class="{ 'admin__tab--active': activeTab === 'utm' }"
          @click="activeTab = 'utm'"
        >
          Origens
        </button>
        <button
          class="admin__tab"
          :class="{ 'admin__tab--active': activeTab === 'cms' }"
          @click="activeTab = 'cms'"
        >
          Editor do Site
        </button>
      </nav>
      <button class="admin__logout" @click="logout">Sair</button>
    </header>

    <main class="admin__main">
      <section v-if="activeTab === 'overview'">
        <div v-if="admin.loading" class="admin__loading">Carregando…</div>
        <p v-else-if="admin.error" class="admin__error">{{ admin.error }}</p>

        <template v-else>
          <div class="admin__section-label">
            <span class="label">Métricas gerais</span>
          </div>

          <div class="overview-cards">
            <div class="overview-card">
              <span class="overview-card__value">{{ admin.overview?.totalCreators ?? 0 }}</span>
              <span class="overview-card__label">Creators cadastrados</span>
            </div>
            <div class="overview-card">
              <span class="overview-card__value">{{ admin.overview?.totalViews ?? 0 }}</span>
              <span class="overview-card__label">Visualizações</span>
            </div>
            <div class="overview-card">
              <span class="overview-card__value">{{ admin.overview?.totalFormStarts ?? 0 }}</span>
              <span class="overview-card__label">Formulários iniciados</span>
            </div>
            <div class="overview-card">
              <span class="overview-card__value">{{ admin.overview?.totalConversions ?? 0 }}</span>
              <span class="overview-card__label">Conversões</span>
            </div>
            <div class="overview-card overview-card--accent">
              <span class="overview-card__value">{{
                formatPct(admin.overview?.conversionRate)
              }}</span>
              <span class="overview-card__label">Taxa de conversão</span>
              <span class="overview-card__sub">views → cadastros</span>
            </div>
          </div>

          <div class="admin__section-label" style="margin-top: 2.5rem">
            <span class="label">Funil de conversão</span>
          </div>

          <div class="funnel">
            <div class="funnel__step">
              <div class="funnel__bar-wrap">
                <div class="funnel__bar funnel__bar--full" />
              </div>
              <div class="funnel__info">
                <span class="funnel__label">Visualizações</span>
                <span class="funnel__value">{{ admin.overview?.totalViews ?? 0 }}</span>
              </div>
            </div>
            <div class="funnel__step">
              <div class="funnel__bar-wrap">
                <div
                  class="funnel__bar"
                  :style="{
                    width: admin.overview?.totalViews
                      ? Math.round(
                          (admin.overview.totalFormStarts / admin.overview.totalViews) * 100,
                        ) + '%'
                      : '0%',
                  }"
                />
              </div>
              <div class="funnel__info">
                <span class="funnel__label">Formulários iniciados</span>
                <span class="funnel__value">{{ admin.overview?.totalFormStarts ?? 0 }}</span>
              </div>
            </div>
            <div class="funnel__step">
              <div class="funnel__bar-wrap">
                <div
                  class="funnel__bar funnel__bar--accent"
                  :style="{
                    width: admin.overview?.totalViews
                      ? Math.round(
                          (admin.overview.totalConversions / admin.overview.totalViews) * 100,
                        ) + '%'
                      : '0%',
                  }"
                />
              </div>
              <div class="funnel__info">
                <span class="funnel__label">Conversões</span>
                <span class="funnel__value">{{ admin.overview?.totalConversions ?? 0 }}</span>
              </div>
            </div>
          </div>
        </template>
      </section>

      <section v-else-if="activeTab === 'creators'">
        <div v-if="admin.loading" class="admin__loading">Carregando…</div>
        <p v-else-if="admin.error" class="admin__error">{{ admin.error }}</p>

        <template v-else>
          <div class="admin__section-label">
            <span class="label">{{ admin.creators.length }} creators cadastrados</span>
          </div>

          <div v-if="admin.creators.length === 0" class="admin__empty">
            Nenhum creator cadastrado ainda.
          </div>

          <div v-else class="table-wrap">
            <table class="table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>Nicho</th>
                  <th>Plataforma</th>
                  <th>Audiência</th>
                  <th>Status</th>
                  <th>Link rastreável</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="creator in admin.creators" :key="creator.id">
                  <td class="table__name">{{ creator.name }}</td>
                  <td class="table__muted">{{ creator.email }}</td>
                  <td>{{ creator.niche ?? "—" }}</td>
                  <td>{{ creator.platform ?? "—" }}</td>
                  <td>
                    {{ creator.audience?.toLocaleString("pt-BR") ?? "—" }}
                  </td>
                  <td>
                    <span class="badge" :class="`badge--${creator.status}`">
                      {{ creator.status }}
                    </span>
                  </td>
                  <td>
                    <button class="btn-copy" @click="copy(refLink(creator.refCode))">
                      {{ copied ? "✓ Copiado" : "Copiar link" }}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </section>

      <section v-else-if="activeTab === 'utm'">
        <div v-if="utmLoading" class="admin__loading">Carregando…</div>
        <p v-else-if="utmError" class="admin__error">{{ utmError }}</p>

        <template v-else>
          <div class="admin__section-label">
            <span class="label">Dados por origem de tráfego</span>
          </div>

          <div v-if="utmData.length === 0" class="admin__empty">
            Nenhum dado de origem disponível ainda.<br />
            Acesse a landing com parâmetros UTM para começar a coletar.
          </div>

          <div v-else class="table-wrap">
            <table class="table">
              <thead>
                <tr>
                  <th>Origem</th>
                  <th>Mídia</th>
                  <th>Campanha</th>
                  <th>Views</th>
                  <th>Form starts</th>
                  <th>Conversões</th>
                  <th>Taxa</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in utmData" :key="`${row.source}-${row.medium}-${row.campaign}`">
                  <td class="table__name">{{ row.source }}</td>
                  <td class="table__muted">{{ row.medium ?? "—" }}</td>
                  <td class="table__muted">{{ row.campaign ?? "—" }}</td>
                  <td>{{ row.views }}</td>
                  <td>{{ row.formStarts }}</td>
                  <td>
                    <span class="utm__conversions">{{ row.conversions }}</span>
                  </td>
                  <td>
                    <span
                      class="badge"
                      :class="row.conversionRate >= 20 ? 'badge--approved' : 'badge--pending'"
                    >
                      {{ formatPct(row.conversionRate) }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p class="admin__footnote">
            Taxa de conversão = conversões / visualizações. Ordenado por conversões.
          </p>
        </template>
      </section>

      <section v-else-if="activeTab === 'cms'">
        <div class="admin__section-label">
          <span class="label">Editor do Site</span>
        </div>
        <p class="admin__sub" style="margin-bottom: 2rem">
          Edite os textos da página inicial. As alterações vão ao ar imediatamente ao salvar.
        </p>

        <div v-if="landingConfig" style="display: flex; flex-direction: column; gap: 2rem">
          <div
            v-for="(section, index) in landingConfig.content.sections"
            :key="index"
            class="overview-card"
          >
            <div
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 1rem;
              "
            >
              <h3 style="font-weight: bold; text-transform: uppercase">
                Seção: {{ section.type }}
              </h3>
              <label style="display: flex; align-items: center; gap: 0.5rem; cursor: pointer">
                <input type="checkbox" v-model="section.enabled" /> Mostrar no site
              </label>
            </div>

            <!-- Gera um campo de texto dinâmico para cada chave de "data" -->
            <div v-if="section.data" style="display: flex; flex-direction: column; gap: 1rem">
              <div v-for="(val, key) in section.data" :key="key" class="field">
                <label class="field__label">{{ key }}</label>
                <!-- Se for string, renderiza textarea. Senão (boolean), não faz nada. -->
                <textarea
                  v-if="typeof val === 'string'"
                  v-model="section.data[key]"
                  class="field__input"
                  rows="2"
                ></textarea>
              </div>
            </div>
          </div>

          <button
            type="button"
            @click="saveCms"
            class="btn btn--primary"
            style="align-self: flex-start"
            :disabled="isSavingCms"
          >
            {{ isSavingCms ? "Salvando..." : "Salvar Alterações no Site" }}
          </button>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.admin {
  min-height: 100vh;
  background: var(--color-black);
  color: var(--color-text);
}

.admin__header {
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 0 1.5rem;
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  background: var(--color-black);
  z-index: 10;
  height: 56px;
}

.admin__logo {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--color-text);
  flex-shrink: 0;
}

.admin__tabs {
  display: flex;
  gap: 0;
  flex: 1;
}

.admin__tab {
  padding: 0 1.25rem;
  height: 56px;
  font-size: 0.875rem;
  font-weight: 500;
  font-family: var(--font);
  color: var(--color-text-muted);
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  transition:
    color 0.15s,
    border-color 0.15s;
  margin-bottom: -1px;
}

.admin__tab:hover {
  color: var(--color-text);
}

.admin__tab--active {
  color: var(--color-text);
  border-bottom-color: var(--color-accent);
}

.admin__logout {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  background: none;
  border: none;
  cursor: pointer;
  transition: color 0.15s;
  flex-shrink: 0;
}

.admin__logout:hover {
  color: var(--color-text);
}

.admin__main {
  padding: 2rem 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.admin__section-label {
  margin-bottom: 1.25rem;
}

.admin__loading {
  color: var(--color-text-muted);
  padding: 3rem 0;
  font-size: 0.9375rem;
}

.admin__error {
  color: #f87171;
  padding: 0.75rem 1rem;
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, 0.2);
  border-radius: 6px;
  font-size: 0.875rem;
}

.admin__empty {
  color: var(--color-text-muted);
  padding: 3rem 0;
  font-size: 0.9375rem;
  line-height: 1.7;
}

.admin__footnote {
  margin-top: 1rem;
  font-size: 0.75rem;
  color: var(--color-text-subtle);
}

.overview-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 0.75rem;
}

.overview-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.overview-card--accent {
  border-color: rgba(109, 40, 217, 0.3);
  background: var(--color-accent-dim);
}

.overview-card__value {
  font-size: 2rem;
  font-weight: 700;
  letter-spacing: -0.04em;
  line-height: 1;
}

.overview-card__label {
  font-size: 0.8125rem;
  color: var(--color-text-muted);
  margin-top: 0.25rem;
}

.overview-card__sub {
  font-size: 0.6875rem;
  color: var(--color-text-subtle);
}

.funnel {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 680px;
}

.funnel__step {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 1.25rem;
}

.funnel__bar-wrap {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 4px;
  height: 32px;
  overflow: hidden;
}

.funnel__bar {
  height: 100%;
  background: var(--color-surface-3);
  border-radius: 4px;
  transition: width 0.5s ease;
  min-width: 4px;
}

.funnel__bar--full {
  width: 100%;
}
.funnel__bar--accent {
  background: var(--color-accent);
}

.funnel__info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.125rem;
  min-width: 140px;
}

.funnel__label {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.funnel__value {
  font-size: 1.125rem;
  font-weight: 600;
  letter-spacing: -0.02em;
}

.table-wrap {
  overflow-x: auto;
  border: 1px solid var(--color-border);
  border-radius: 10px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

.table th {
  padding: 0.75rem 1rem;
  text-align: left;
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
}

.table td {
  padding: 0.875rem 1rem;
  border-bottom: 1px solid var(--color-border);
  color: var(--color-text);
}

.table tbody tr:last-child td {
  border-bottom: none;
}

.table tbody tr:hover td {
  background: rgba(255, 255, 255, 0.02);
}

.table__name {
  font-weight: 500;
}

.table__muted {
  color: var(--color-text-muted);
}

.utm__conversions {
  font-weight: 600;
  color: var(--color-accent);
}

.badge {
  display: inline-block;
  padding: 0.2rem 0.6rem;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 500;
}

.badge--pending {
  background: rgba(200, 160, 0, 0.12);
  color: #c8a000;
}
.badge--approved {
  background: rgba(16, 185, 129, 0.12);
  color: #10b981;
}
.badge--rejected {
  background: rgba(248, 113, 113, 0.12);
  color: #f87171;
}

.btn-copy {
  font-size: 0.8rem;
  padding: 0.25rem 0.75rem;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  color: var(--color-text-muted);
  cursor: pointer;
  font-family: var(--font);
  transition:
    border-color 0.15s,
    color 0.15s;
  white-space: nowrap;
}

.btn-copy:hover {
  border-color: var(--color-border-mid);
  color: var(--color-text);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field__label {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text);
  text-transform: capitalize;
}

.field__input {
  width: 100%;
  padding: 0.75rem 1rem;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  color: var(--color-text);
  font-size: 0.9375rem;
  font-family: var(--font);
  outline: none;
  transition: border-color 0.15s;
  resize: vertical;
}

.field__input:focus {
  border-color: var(--color-accent);
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.5rem;
  border-radius: 6px;
  font-size: 0.9375rem;
  font-weight: 500;
  font-family: var(--font);
  cursor: pointer;
  border: none;
  transition:
    background 0.15s,
    opacity 0.15s,
    transform 0.15s;
  letter-spacing: -0.01em;
}

.btn--primary {
  background: var(--color-accent);
  color: #fff;
}

.btn--primary:hover:not(:disabled) {
  background: var(--color-accent-hover);
  transform: translateY(-1px);
}

.btn--primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .admin__tabs {
    gap: 0;
    overflow-x: auto;
  }
  .admin__tab {
    padding: 0 0.875rem;
    font-size: 0.8rem;
  }
  .overview-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  .funnel__step {
    grid-template-columns: 1fr;
  }
  .funnel__info {
    align-items: flex-start;
    flex-direction: row;
    justify-content: space-between;
  }
}
</style>
