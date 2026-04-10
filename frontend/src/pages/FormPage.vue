<script setup lang="ts">
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useFormStore } from "@/stores/form";
import { useTracking } from "@/composables/useTracking";
import { trackingService } from "@/services/tracking";

const router = useRouter();
const form = useFormStore();

useTracking();

onMounted(() => {
  form.restoreFromSession();
  if (form.currentStep === 1) {
    trackingService.send({
      refCode: sessionStorage.getItem("nexus_ref"),
      eventType: "form_start",
    });
  }
});

function validateStep(): boolean {
  if (form.currentStep === 1) {
    if (!form.data.name?.trim()) {
      alert("Informe seu nome");
      return false;
    }
    if (!form.data.email?.trim()) {
      alert("Informe seu e-mail");
      return false;
    }
  }
  if (form.currentStep === 2) {
    if (!form.data.platform) {
      alert("Selecione sua plataforma principal");
      return false;
    }
  }
  return true;
}

function handleNext() {
  if (validateStep()) form.nextStep();
}

async function handleSubmit() {
  if (!validateStep()) return;
  try {
    await form.submit();
    router.push("/obrigado");
  } catch {
    /* erro já em form.error */
  }
}

function toggleMonetization(opt: string) {
  if (!form.data.monetization) form.data.monetization = [];
  const idx = form.data.monetization.indexOf(opt);
  if (idx === -1) form.data.monetization.push(opt);
  else form.data.monetization.splice(idx, 1);
}

const platforms = ["Instagram", "YouTube", "TikTok", "Twitter/X", "LinkedIn", "Outro"];
const niches = [
  "Fitness",
  "Finanças",
  "Tecnologia",
  "Moda",
  "Gastronomia",
  "Educação",
  "Entretenimento",
  "Outro",
];
const revenues = [
  "Ainda não monetizo",
  "Até R$1.000",
  "R$1.000–R$5.000",
  "R$5.000–R$20.000",
  "Acima de R$20.000",
];
const monetizationOptions = [
  "Stories patrocinados",
  "Reels/Shorts",
  "Lives",
  "Infoprodutos",
  "Mentorias",
  "Afiliados",
  "Outro",
];
const availabilities = ["Até 2h por dia", "4h por dia", "Tempo integral"];
const commitments = ["Quero testar", "Estou comprometido", "É minha prioridade máxima"];

const stepLabels = ["Identificação", "Sua audiência", "Monetização", "Perfil"];
const stepDescs = [
  "Dados básicos para criar seu acesso.",
  "Onde você opera e qual o tamanho da sua base.",
  "Como você gera receita hoje.",
  "Disponibilidade e objetivos.",
];
</script>

<template>
  <div class="form-page">
    <!-- Topbar -->
    <header class="form-page__topbar">
      <a href="/" class="form-page__logo">NEXUS</a>
      <span class="form-page__topbar-step">{{ form.currentStep }}/{{ form.totalSteps }}</span>
    </header>

    <!-- Progress -->
    <div class="form-page__progress">
      <div class="form-page__progress-fill" :style="{ width: form.progress + '%' }" />
    </div>

    <main class="form-page__main">
      <div class="form-page__container">
        <!-- Step header -->
        <div class="form-page__step-header">
          <div class="form-page__dots">
            <div
              v-for="i in form.totalSteps"
              :key="i"
              class="form-page__dot"
              :class="{
                'form-page__dot--active': i === form.currentStep,
                'form-page__dot--done': i < form.currentStep,
              }"
            />
          </div>
          <span class="label">{{ stepLabels[form.currentStep - 1] }}</span>
          <h1 class="form-page__title">{{ stepDescs[form.currentStep - 1] }}</h1>
        </div>

        <!-- ── Etapa 1 — Dados básicos ── -->
        <section v-if="form.currentStep === 1" class="form-page__fields">
          <div class="field">
            <label class="field__label">Nome completo</label>
            <input
              v-model="form.data.name"
              type="text"
              class="field__input"
              placeholder="Seu nome"
              autocomplete="name"
            />
          </div>
          <div class="field">
            <label class="field__label">E-mail</label>
            <input
              v-model="form.data.email"
              type="email"
              class="field__input"
              placeholder="seu@email.com"
              autocomplete="email"
            />
          </div>
          <div class="field">
            <label class="field__label">
              WhatsApp
              <span class="field__optional">opcional</span>
            </label>
            <input
              v-model="form.data.phone"
              type="tel"
              class="field__input"
              placeholder="(11) 99999-9999"
              autocomplete="tel"
            />
          </div>
        </section>

        <!-- ── Etapa 2 — Audiência ── -->
        <section v-else-if="form.currentStep === 2" class="form-page__fields">
          <div class="field">
            <label class="field__label">Plataforma principal</label>
            <div class="chips">
              <button
                v-for="p in platforms"
                :key="p"
                type="button"
                class="chip"
                :class="{ 'chip--active': form.data.platform === p }"
                @click="form.data.platform = p"
              >
                {{ p }}
              </button>
            </div>
          </div>
          <div class="field">
            <label class="field__label">
              Tamanho da audiência
              <span class="field__hint"
                >{{ (form.data.audience ?? 0).toLocaleString("pt-BR") }} seguidores</span
              >
            </label>
            <input
              v-model.number="form.data.audience"
              type="range"
              class="field__slider"
              min="0"
              max="1000000"
              step="1000"
            />
            <div class="field__slider-scale"><span>0</span><span>500k</span><span>1M</span></div>
          </div>
          <div class="field">
            <label class="field__label">Nicho principal</label>
            <div class="chips">
              <button
                v-for="n in niches"
                :key="n"
                type="button"
                class="chip"
                :class="{ 'chip--active': form.data.niche === n }"
                @click="form.data.niche = n"
              >
                {{ n }}
              </button>
            </div>
          </div>
        </section>

        <!-- ── Etapa 3 — Monetização ── -->
        <section v-else-if="form.currentStep === 3" class="form-page__fields">
          <div class="field">
            <label class="field__label">Receita mensal atual</label>
            <div class="chips chips--column">
              <button
                v-for="r in revenues"
                :key="r"
                type="button"
                class="chip chip--wide"
                :class="{ 'chip--active': form.data.currentRevenue === r }"
                @click="form.data.currentRevenue = r"
              >
                {{ r }}
              </button>
            </div>
          </div>
          <div class="field">
            <label class="field__label">
              Métodos que já usa
              <span class="field__hint">pode selecionar mais de um</span>
            </label>
            <div class="chips">
              <button
                v-for="opt in monetizationOptions"
                :key="opt"
                type="button"
                class="chip"
                :class="{ 'chip--active': form.data.monetization?.includes(opt) }"
                @click="toggleMonetization(opt)"
              >
                {{ opt }}
              </button>
            </div>
          </div>
        </section>

        <!-- ── Etapa 4 — Perfil ── -->
        <section v-else-if="form.currentStep === 4" class="form-page__fields">
          <div class="field">
            <label class="field__label">Disponibilidade para o projeto</label>
            <div class="chips chips--column">
              <button
                v-for="a in availabilities"
                :key="a"
                type="button"
                class="chip chip--wide"
                :class="{ 'chip--active': form.data.availability === a }"
                @click="form.data.availability = a"
              >
                {{ a }}
              </button>
            </div>
          </div>
          <div class="field">
            <label class="field__label">Principal objetivo com o NEXUS</label>
            <textarea
              v-model="form.data.goal"
              class="field__textarea"
              placeholder="O que você quer alcançar nos próximos 90 dias?"
              rows="3"
            />
          </div>
          <div class="field">
            <label class="field__label">Nível de comprometimento</label>
            <div class="chips chips--column">
              <button
                v-for="c in commitments"
                :key="c"
                type="button"
                class="chip chip--wide"
                :class="{ 'chip--active': form.data.commitment === c }"
                @click="form.data.commitment = c"
              >
                {{ c }}
              </button>
            </div>
          </div>
        </section>

        <!-- Erro -->
        <p v-if="form.error" class="form-page__error">{{ form.error }}</p>

        <!-- Navegação -->
        <div class="form-page__nav">
          <button
            v-if="form.currentStep > 1"
            type="button"
            class="btn btn--ghost"
            @click="form.prevStep()"
          >
            ← Voltar
          </button>

          <button
            v-if="form.currentStep < form.totalSteps"
            type="button"
            class="btn btn--primary"
            @click="handleNext"
          >
            Continuar
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>

          <button
            v-else
            type="button"
            class="btn btn--primary"
            :disabled="form.isSubmitting"
            @click="handleSubmit"
          >
            {{ form.isSubmitting ? "Enviando…" : "Finalizar cadastro" }}
            <svg v-if="!form.isSubmitting" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<style scoped>
.form-page {
  min-height: 100vh;
  background: var(--color-black);
  color: var(--color-text);
  display: flex;
  flex-direction: column;
}

/* Topbar */
.form-page__topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid var(--color-border);
}

.form-page__logo {
  font-size: 0.875rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--color-text);
  text-decoration: none;
}

.form-page__topbar-step {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

/* Progress */
.form-page__progress {
  height: 2px;
  background: var(--color-surface-2);
}

.form-page__progress-fill {
  height: 100%;
  background: var(--color-accent);
  transition: width 0.4s ease;
}

/* Main */
.form-page__main {
  flex: 1;
  display: flex;
  justify-content: center;
  padding: 3rem 1.5rem 4rem;
}

.form-page__container {
  width: 100%;
  max-width: 560px;
}

/* Step header */
.form-page__step-header {
  margin-bottom: 2.5rem;
}

.form-page__dots {
  display: flex;
  gap: 0.375rem;
  margin-bottom: 1.5rem;
}

.form-page__dot {
  height: 3px;
  width: 24px;
  border-radius: 99px;
  background: var(--color-surface-3);
  transition:
    width 0.2s,
    background 0.2s;
}

.form-page__dot--active {
  background: var(--color-accent);
  width: 40px;
}

.form-page__dot--done {
  background: var(--color-accent);
  opacity: 0.35;
}

.form-page__step-header .label {
  display: block;
  margin-bottom: 0.625rem;
}

.form-page__title {
  font-size: clamp(1.25rem, 3vw, 1.75rem);
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.3;
}

/* Fields */
.form-page__fields {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  margin-bottom: 2.5rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}

.field__label {
  font-size: 0.875rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.field__optional {
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--color-text-muted);
}

.field__hint {
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--color-accent);
  margin-left: auto;
}

.field__input,
.field__textarea {
  width: 100%;
  padding: 0.75rem 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  color: var(--color-text);
  font-size: 0.9375rem;
  font-family: var(--font);
  outline: none;
  transition: border-color 0.15s;
}

.field__input::placeholder,
.field__textarea::placeholder {
  color: var(--color-text-muted);
}

.field__input:focus,
.field__textarea:focus {
  border-color: var(--color-accent);
}

.field__textarea {
  resize: vertical;
  line-height: 1.6;
}

/* Slider */
.field__slider {
  width: 100%;
  height: 2px;
  -webkit-appearance: none;
  appearance: none;
  background: var(--color-surface-3);
  border-radius: 2px;
  outline: none;
  cursor: pointer;
}

.field__slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--color-accent);
  border: 2px solid var(--color-black);
  box-shadow: 0 0 0 3px var(--color-accent-glow);
  cursor: pointer;
  transition: box-shadow 0.15s;
}

.field__slider::-webkit-slider-thumb:hover {
  box-shadow: 0 0 0 6px var(--color-accent-glow);
}

.field__slider-scale {
  display: flex;
  justify-content: space-between;
  font-size: 0.6875rem;
  color: var(--color-text-subtle);
}

/* Chips */
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.chips--column {
  flex-direction: column;
  gap: 0.375rem;
}

.chip {
  padding: 0.5rem 0.875rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  color: var(--color-text-muted);
  font-size: 0.875rem;
  font-family: var(--font);
  cursor: pointer;
  text-align: left;
  transition:
    border-color 0.15s,
    color 0.15s,
    background 0.15s;
}

.chip:hover {
  border-color: var(--color-border-mid);
  color: var(--color-text);
}

.chip--active {
  background: var(--color-accent-dim);
  border-color: rgba(109, 40, 217, 0.5);
  color: var(--color-text);
}

.chip--wide {
  width: 100%;
  padding: 0.75rem 1rem;
}

/* Erro */
.form-page__error {
  font-size: 0.875rem;
  color: #f87171;
  margin-bottom: 1.25rem;
  padding: 0.75rem 1rem;
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, 0.2);
  border-radius: 6px;
}

/* Navegação */
.form-page__nav {
  display: flex;
  gap: 0.75rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.5rem;
  border-radius: 6px;
  font-size: 0.9375rem;
  font-weight: 500;
  font-family: var(--font);
  cursor: pointer;
  border: none;
  transition:
    background 0.15s,
    opacity 0.15s,
    transform 0.15s;
  letter-spacing: -0.01em;
}

.btn--primary {
  background: var(--color-accent);
  color: #fff;
  flex: 1;
  justify-content: center;
}

.btn--primary:hover:not(:disabled) {
  background: var(--color-accent-hover);
  transform: translateY(-1px);
}

.btn--primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn--ghost {
  background: transparent;
  border: 1px solid var(--color-border);
  color: var(--color-text-muted);
}

.btn--ghost:hover {
  border-color: var(--color-border-mid);
  color: var(--color-text);
}

@media (max-width: 480px) {
  .form-page__main {
    padding: 2rem 1rem 3rem;
  }
}
</style>
