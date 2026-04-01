import api from "./api";
import type { AnalyticsOverview, Creator } from "@/types";

export const analyticsService = {
  async getOverview(): Promise<AnalyticsOverview> {
    const { data } = await api.get<AnalyticsOverview>("/analytics/overview");
    return data;
  },

  async getCreators(): Promise<Creator[]> {
    const { data } = await api.get<Creator[]>("/analytics/creators");
    return data;
  },

  async getPerformance(): Promise<unknown[]> {
    const { data } = await api.get("/analytics/performance");
    return data;
  },
};
