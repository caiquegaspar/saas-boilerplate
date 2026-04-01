import { defineStore } from "pinia";
import { ref } from "vue";
import { analyticsService } from "@/services/analytics";
import type { AnalyticsOverview, Creator } from "@/types";

export const useAdminStore = defineStore("admin", () => {
  const overview = ref<AnalyticsOverview | null>(null);
  const creators = ref<Creator[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchOverview() {
    loading.value = true;
    error.value = null;
    try {
      overview.value = await analyticsService.getOverview();
    } catch {
      error.value = "Erro ao carregar visão geral";
    } finally {
      loading.value = false;
    }
  }

  async function fetchCreators() {
    error.value = null;
    try {
      creators.value = await analyticsService.getCreators();
    } catch {
      error.value = "Erro ao carregar creators";
    }
  }

  async function fetchAll() {
    await Promise.all([fetchOverview(), fetchCreators()]);
  }

  return { overview, creators, loading, error, fetchOverview, fetchCreators, fetchAll };
});
