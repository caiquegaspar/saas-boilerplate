import api from "./api";
import type { LandingConfig } from "@/types";

export const cmsService = {
  async getLanding(): Promise<LandingConfig> {
    const { data } = await api.get<LandingConfig>("/cms/landing/main");
    return data;
  },

  async updateLanding(id: string, content: LandingConfig["content"]): Promise<LandingConfig> {
    const { data } = await api.patch<LandingConfig>(`/cms/landing/${id}`, { content });
    return data;
  },
};
