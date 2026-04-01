<script setup lang="ts">
import { onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { useAdminStore } from "@/stores/admin";
import { useAuthStore } from "@/stores/auth";
import { useClipboard } from "@/composables/useClipboard";

const router = useRouter();
const admin = useAdminStore();
const auth = useAuthStore();
const { copy, copied } = useClipboard();

onMounted(() => admin.fetchAll());

function logout() {
  auth.logout();
  router.push("/login");
}

function refLink(refCode: string) {
  return `${window.location.origin}/cadastro?ref=${refCode}`;
}

const conversionPct = computed(() => admin.overview?.conversionRate ?? "—");
</script>

<template>
  <div class="admin">
    <!-- Header -->
    <header class="admin__header">
      <h1 class="admin__title">NEXUS Admin</h1>
      <button class="admin__logout" @click="logout">Sair</button>
    </header>

    <main class="admin__main">
      <!-- Loading -->
      <div v-if="admin.loading" class="admin__loading">Carregando…</div>

      <!-- Erro -->
      <p v-else-if="admin.error" class="admin__error">{{ admin.error }}</p>

      <template v-else>
        <!-- Overview cards -->
        <section class="admin__overview">
          <div class="admin__card">
            <span class="admin__card-value">{{ admin.overview?.totalCreators ?? 0 }}</span>
            <span class="admin__card-label">Creators</span>
          </div>
          <div class="admin__card">
            <span class="admin__card-value">{{ admin.overview?.totalViews ?? 0 }}</span>
            <span class="admin__card-label">Visualizações</span>
          </div>
          <div class="admin__card">
            <span class="admin__card-value">{{ admin.overview?.totalFormStarts ?? 0 }}</span>
            <span class="admin__card-label">Formulários iniciados</span>
          </div>
          <div class="admin__card">
            <span class="admin__card-value">{{ admin.overview?.totalConversions ?? 0 }}</span>
            <span class="admin__card-label">Conversões</span>
          </div>
          <div class="admin__card admin__card--highlight">
            <span class="admin__card-value">{{ conversionPct }}</span>
            <span class="admin__card-label">Taxa de conversão</span>
          </div>
        </section>

        <!-- Tabela de creators -->
        <section class="admin__table-section">
          <h2 class="admin__section-title">Creators cadastrados</h2>

          <div v-if="admin.creators.length === 0" class="admin__empty">
            Nenhum creator cadastrado ainda.
          </div>

          <div v-else class="admin__table-wrapper">
            <table class="admin__table">
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>E-mail</th>
                  <th>Nicho</th>
                  <th>Plataforma</th>
                  <th>Audiência</th>
                  <th>Status</th>
                  <th>Link</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="creator in admin.creators" :key="creator.id">
                  <td>{{ creator.name }}</td>
                  <td>{{ creator.email }}</td>
                  <td>{{ creator.niche ?? "—" }}</td>
                  <td>{{ creator.platform ?? "—" }}</td>
                  <td>{{ creator.audience?.toLocaleString("pt-BR") ?? "—" }}</td>
                  <td>
                    <span class="admin__badge" :class="`admin__badge--${creator.status}`">
                      {{ creator.status }}
                    </span>
                  </td>
                  <td>
                    <button class="admin__copy" @click="copy(refLink(creator.refCode))">
                      {{ copied ? "✓ Copiado" : "Copiar link" }}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </template>
    </main>
  </div>
</template>

<style scoped>
.admin {
  min-height: 100vh;
}

.admin__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid rgba(128, 128, 128, 0.2);
  position: sticky;
  top: 0;
  background: inherit;
  z-index: 10;
}

.admin__title {
  font-size: 1.125rem;
  font-weight: 700;
}
.admin__logout {
  font-size: 0.875rem;
  opacity: 0.5;
  background: none;
  border: none;
  cursor: pointer;
}
.admin__logout:hover {
  opacity: 1;
}

.admin__main {
  padding: 2rem 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.admin__loading {
  opacity: 0.5;
  padding: 2rem 0;
}
.admin__error {
  color: #e53e3e;
}

.admin__overview {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 1rem;
  margin-bottom: 2.5rem;
}

.admin__card {
  padding: 1.25rem;
  border: 1px solid rgba(128, 128, 128, 0.15);
  border-radius: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.admin__card--highlight {
  border-color: rgba(128, 128, 128, 0.3);
}

.admin__card-value {
  font-size: 2rem;
  font-weight: 700;
  line-height: 1;
}

.admin__card-label {
  font-size: 0.8rem;
  opacity: 0.55;
}

.admin__section-title {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.admin__empty {
  opacity: 0.5;
  padding: 2rem 0;
}

.admin__table-wrapper {
  overflow-x: auto;
  border: 1px solid rgba(128, 128, 128, 0.15);
  border-radius: 0.75rem;
}

.admin__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
}

.admin__table th,
.admin__table td {
  padding: 0.75rem 1rem;
  text-align: left;
  border-bottom: 1px solid rgba(128, 128, 128, 0.1);
}

.admin__table th {
  font-weight: 600;
  opacity: 0.65;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.admin__table tbody tr:last-child td {
  border-bottom: none;
}

.admin__badge {
  display: inline-block;
  padding: 0.125rem 0.5rem;
  border-radius: 99px;
  font-size: 0.75rem;
  font-weight: 500;
}

.admin__badge--pending {
  background: rgba(200, 160, 0, 0.15);
}
.admin__badge--approved {
  background: rgba(0, 160, 80, 0.15);
}
.admin__badge--rejected {
  background: rgba(200, 0, 0, 0.15);
}

.admin__copy {
  font-size: 0.8rem;
  padding: 0.25rem 0.625rem;
  border: 1px solid rgba(128, 128, 128, 0.3);
  border-radius: 0.375rem;
  background: none;
  cursor: pointer;
  transition: opacity 0.15s;
}

.admin__copy:hover {
  opacity: 0.7;
}
</style>
