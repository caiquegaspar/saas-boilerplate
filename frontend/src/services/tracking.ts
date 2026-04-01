import api from "./api";
import type { TrackEventPayload } from "@/types";

export const trackingService = {
  // Falha silenciosa — nunca lançar erro para o caller.
  // Um evento perdido é menos grave que uma página quebrada.
  send(payload: TrackEventPayload): Promise<void> {
    return api.post("/track/event", payload).catch(() => {});
  },
};
