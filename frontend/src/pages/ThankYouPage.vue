<script setup lang="ts">
import { onMounted } from "vue";
import { trackingService } from "@/services/tracking";
import { getSessionTrackingParams } from "@/composables/useTracking";

onMounted(() => {
  const { refCode, utmSource, utmMedium, utmCampaign, utmContent, utmTerm } =
    getSessionTrackingParams();

  trackingService.send({
    refCode,
    eventType: "conversion",
    utmSource,
    utmMedium,
    utmCampaign,
    utmContent,
    utmTerm,
  });
});
</script>

<template>
  <div class="thankyou">
    <div class="thankyou__content">
      <div class="thankyou__icon">✓</div>
      <h1 class="thankyou__title">Cadastro realizado!</h1>
      <p class="thankyou__sub">
        Em breve você vai receber mais informações por e-mail. Fique de olho na caixa de entrada.
      </p>
      <a href="/" class="thankyou__back">Voltar ao início</a>
    </div>
  </div>
</template>

<style scoped>
.thankyou {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
}

.thankyou__content {
  max-width: 480px;
}

.thankyou__icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  opacity: 0.8;
}

.thankyou__title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.thankyou__sub {
  opacity: 0.65;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.thankyou__back {
  display: inline-block;
  padding: 0.75rem 2rem;
  border-radius: 0.5rem;
  border: 1px solid currentColor;
  text-decoration: none;
  font-weight: 500;
  opacity: 0.7;
  transition: opacity 0.15s;
}

.thankyou__back:hover {
  opacity: 1;
}
</style>
