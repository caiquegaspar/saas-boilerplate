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
    name: "",
    email: "",
    phone: "",
    platform: "",
    audience: undefined,
    niche: "",
    currentRevenue: "",
    monetization: [],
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
    } catch (e: unknown) {
      const msg = (e as { response?: { data?: { message?: string } } })?.response?.data?.message;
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
