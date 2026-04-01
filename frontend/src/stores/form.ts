import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { creatorService } from "@/services/creators";
import type { CreateCreatorDto } from "@/types";

const STORAGE_KEY = "nexus_form";

export const useFormStore = defineStore("form", () => {
  const currentStep = ref(1);
  const totalSteps = 4;
  const isSubmitting = ref(false);
  const error = ref<string | null>(null);

  const data = ref<CreateCreatorDto>({
    // Etapa 1 — entrada leve
    name: "",
    email: "",
    phone: "",
    // Etapa 2 — diagnóstico de audiência
    platform: "",
    audience: undefined,
    niche: "",
    // Etapa 3 — análise de monetização
    currentRevenue: "",
    monetization: [],
    // Etapa 4 — filtragem de perfil
    availability: "",
    goal: "",
    commitment: "",
  });

  const progress = computed(() => Math.round((currentStep.value / totalSteps) * 100));

  function nextStep() {
    if (currentStep.value < totalSteps) currentStep.value++;
    persistStep();
  }

  function prevStep() {
    if (currentStep.value > 1) currentStep.value--;
  }

  // Salva progresso no sessionStorage a cada etapa avançada.
  // sessionStorage — não localStorage — porque ao abrir nova sessão
  // o creator deve começar do zero, não continuar de onde parou.
  function persistStep() {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        step: currentStep.value,
        data: data.value,
      }),
    );
  }

  function restoreFromSession() {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved);
      currentStep.value = parsed.step ?? 1;
      Object.assign(data.value, parsed.data);
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  }

  async function submit() {
    isSubmitting.value = true;
    error.value = null;
    try {
      const result = await creatorService.create(data.value);
      sessionStorage.removeItem(STORAGE_KEY);
      return result;
    } catch (e: any) {
      const msg = e?.response?.data?.message;
      error.value = Array.isArray(msg) ? msg[0] : (msg ?? "Erro ao enviar. Tente novamente.");
      throw e;
    } finally {
      isSubmitting.value = false;
    }
  }

  function reset() {
    currentStep.value = 1;
    error.value = null;
    sessionStorage.removeItem(STORAGE_KEY);
  }

  return {
    currentStep,
    totalSteps,
    data,
    progress,
    isSubmitting,
    error,
    nextStep,
    prevStep,
    persistStep,
    restoreFromSession,
    submit,
    reset,
  };
});
