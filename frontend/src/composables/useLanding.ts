import { ref, onMounted } from "vue";
import { cmsService } from "@/services/cms";

export interface SectionData {
  type: string;
  enabled: boolean;
  order: number;
  data: Record<string, string | number | boolean | string[]>;
}

// Fallback padrão — garante que a landing nunca aparece em branco
// mesmo que a API esteja offline ou o seed não tenha rodado ainda.
const FALLBACK_SECTIONS: SectionData[] = [
  {
    type: "hero",
    enabled: true,
    order: 1,
    data: {
      headline: "Monetize sua audiência com estratégia",
      subheadline: "Descubra como creators estão gerando receita previsível",
      cta: "Quero participar",
    },
  },
  {
    type: "dashboard_mockup",
    enabled: true,
    order: 2,
    data: {},
  },
  {
    type: "earnings_simulator",
    enabled: true,
    order: 2,
    data: {},
  },
  {
    type: "how_it_works",
    enabled: true,
    order: 3,
    data: {},
  },
  {
    type: "final_cta",
    enabled: true,
    order: 5,
    data: {
      headline: "Pronto para começar?",
      cta: "Fazer cadastro",
    },
  },
];

export function useLanding() {
  const sections = ref<SectionData[]>([]);
  const loading = ref(true);
  const error = ref<string | null>(null);

  onMounted(async () => {
    try {
      const config = await cmsService.getLanding();

      sections.value = (config.content.sections as SectionData[])
        .filter((s) => s.enabled !== false)
        .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
    } catch (e) {
      // Falha silenciosa — usa o fallback para não bloquear o usuário
      console.warn("[CMS] Falha ao carregar configuração. Usando fallback padrão.", e);
      error.value = "cms_unavailable";
      sections.value = FALLBACK_SECTIONS;
    } finally {
      loading.value = false;
    }
  });

  return { sections, loading, error };
}
