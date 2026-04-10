import { ref, onMounted } from "vue";
import { cmsService } from "@/services/cms";

export interface SectionData {
  type: string;
  enabled: boolean;
  order: number;
  data: Record<string, string | number | boolean | string[]>;
}

// Fallback padrão — espelha exatamente o seed do backend.
// Atualizar aqui sempre que o seed mudar.
const FALLBACK_SECTIONS: SectionData[] = [
  {
    type: "hero",
    enabled: true,
    order: 1,
    data: {
      headline: "Monetização de audiência.\nCom dados reais.",
      subheadline:
        "Uma infraestrutura para creators que querem operar com precisão, não com achismo.",
      cta: "Iniciar operação",
    },
  },
  {
    type: "dashboard_mockup",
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
    type: "earnings_simulator",
    enabled: true,
    order: 4,
    data: {},
  },
  {
    type: "social_proof",
    enabled: false, // ativar quando tiver dados reais
    order: 5,
    data: {},
  },
  {
    type: "final_cta",
    enabled: true,
    order: 6,
    data: {
      headline: "Pronto para operar\ncom dados reais?",
      cta: "Iniciar operação",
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
      console.warn("[CMS] Falha ao carregar configuração. Usando fallback.", e);
      error.value = "cms_unavailable";
      sections.value = FALLBACK_SECTIONS.filter((s) => s.enabled !== false);
    } finally {
      loading.value = false;
    }
  });

  return { sections, loading, error };
}
