import { onMounted } from "vue";
import { useRoute } from "vue-router";
import { trackingService } from "@/services/tracking";

export const TRACKING_KEYS = {
  ref: "nexus_ref",
  utmSource: "nexus_utm_source",
  utmMedium: "nexus_utm_medium",
  utmCampaign: "nexus_utm_campaign",
  utmContent: "nexus_utm_content",
  utmTerm: "nexus_utm_term",
} as const;

export function useTracking() {
  const route = useRoute();

  onMounted(() => {
    const { ref, utm_source, utm_medium, utm_campaign, utm_content, utm_term } = route.query;

    if (ref) sessionStorage.setItem(TRACKING_KEYS.ref, String(ref));
    if (utm_source) sessionStorage.setItem(TRACKING_KEYS.utmSource, String(utm_source));
    if (utm_medium) sessionStorage.setItem(TRACKING_KEYS.utmMedium, String(utm_medium));
    if (utm_campaign) sessionStorage.setItem(TRACKING_KEYS.utmCampaign, String(utm_campaign));
    if (utm_content) sessionStorage.setItem(TRACKING_KEYS.utmContent, String(utm_content));
    if (utm_term) sessionStorage.setItem(TRACKING_KEYS.utmTerm, String(utm_term));

    trackingService.send({
      refCode: ref ? String(ref) : null,
      eventType: "view",
      utmSource: utm_source ? String(utm_source) : null,
      utmMedium: utm_medium ? String(utm_medium) : null,
      utmCampaign: utm_campaign ? String(utm_campaign) : null,
      utmContent: utm_content ? String(utm_content) : null,
      utmTerm: utm_term ? String(utm_term) : null,
    });
  });
}

export function getSessionTrackingParams() {
  return {
    refCode: sessionStorage.getItem(TRACKING_KEYS.ref),
    utmSource: sessionStorage.getItem(TRACKING_KEYS.utmSource),
    utmMedium: sessionStorage.getItem(TRACKING_KEYS.utmMedium),
    utmCampaign: sessionStorage.getItem(TRACKING_KEYS.utmCampaign),
    utmContent: sessionStorage.getItem(TRACKING_KEYS.utmContent),
    utmTerm: sessionStorage.getItem(TRACKING_KEYS.utmTerm),
  };
}
