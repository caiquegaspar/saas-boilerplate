import { onMounted } from "vue";
import { useRoute } from "vue-router";
import { trackingService } from "@/services/tracking";

// Chaves do sessionStorage — centralizadas para evitar typos.
export const TRACKING_KEYS = {
  ref: "nexus_ref",
  utmSource: "nexus_utm_source",
  utmMedium: "nexus_utm_medium",
  utmCampaign: "nexus_utm_campaign",
} as const;

export function useTracking() {
  const route = useRoute();

  onMounted(() => {
    const { ref, utm_source, utm_medium, utm_campaign, utm_content } = route.query;

    // Persiste os parâmetros de rastreamento na sessão.
    // Eles serão lidos pelo pixel de conversão na ThankYouPage.
    if (ref) sessionStorage.setItem(TRACKING_KEYS.ref, String(ref));
    if (utm_source) sessionStorage.setItem(TRACKING_KEYS.utmSource, String(utm_source));
    if (utm_medium) sessionStorage.setItem(TRACKING_KEYS.utmMedium, String(utm_medium));
    if (utm_campaign) sessionStorage.setItem(TRACKING_KEYS.utmCampaign, String(utm_campaign));

    trackingService.send({
      creatorId: ref ? String(ref) : null,
      eventType: "view",
      utmSource: utm_source ? String(utm_source) : null,
      utmMedium: utm_medium ? String(utm_medium) : null,
      utmCampaign: utm_campaign ? String(utm_campaign) : null,
      utmContent: utm_content ? String(utm_content) : null,
    });
  });
}
