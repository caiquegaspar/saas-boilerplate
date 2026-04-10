import api from "./api";
import type { TrackEventPayload } from "@/types";

export const trackingService = {
  async send(payload: TrackEventPayload): Promise<void> {
    return api
      .post("/track/event", payload)
      .then(() => {})
      .catch(() => {});
  },
};
