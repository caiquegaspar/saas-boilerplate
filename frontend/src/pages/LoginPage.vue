<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = useRouter();
const auth = useAuthStore();

const email = ref("");
const password = ref("");
const loading = ref(false);
const error = ref<string | null>(null);

async function submit() {
  error.value = null;
  loading.value = true;
  try {
    await auth.login(email.value, password.value);
    router.push("/admin");
  } catch {
    error.value = "E-mail ou senha incorretos";
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="login">
    <div class="login__card">
      <div class="login__header">
        <span class="login__logo">NEXUS</span>
        <h1 class="login__title">Admin access</h1>
        <p class="login__sub">Restricted area. Use your access credentials.</p>
      </div>

      <form @submit.prevent="submit" class="login__form">
        <div class="field">
          <label class="field__label" for="email">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            autocomplete="email"
            placeholder="admin@nexus.com"
            class="field__input"
          />
        </div>

        <div class="field">
          <label class="field__label" for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            autocomplete="current-password"
            placeholder="••••••••"
            class="field__input"
          />
        </div>

        <p v-if="error" class="login__error">{{ error }}</p>

        <button type="submit" :disabled="loading" class="login__btn">
          {{ loading ? "Signing in…" : "Sign in to the system" }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login {
  min-height: 100vh;
  background: var(--color-black);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.login__card {
  width: 100%;
  max-width: 400px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 2.5rem;
}

.login__header {
  margin-bottom: 2rem;
}

.login__logo {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--color-accent);
  margin-bottom: 1.25rem;
}

.login__title {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 0.375rem;
  color: var(--color-text);
}

.login__sub {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  font-weight: 300;
}

.login__form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field__label {
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--color-text);
}

.field__input {
  width: 100%;
  padding: 0.75rem 1rem;
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: 6px;
  color: var(--color-text);
  font-size: 0.9375rem;
  font-family: var(--font);
  outline: none;
  transition: border-color 0.15s;
}

.field__input::placeholder {
  color: var(--color-text-muted);
}

.field__input:focus {
  border-color: var(--color-accent);
}

.login__error {
  font-size: 0.875rem;
  color: #f87171;
  padding: 0.75rem 1rem;
  background: rgba(248, 113, 113, 0.08);
  border: 1px solid rgba(248, 113, 113, 0.2);
  border-radius: 6px;
}

.login__btn {
  width: 100%;
  padding: 0.875rem;
  background: var(--color-accent);
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 0.9375rem;
  font-weight: 500;
  font-family: var(--font);
  cursor: pointer;
  transition:
    background 0.15s,
    transform 0.15s;
  letter-spacing: -0.01em;
  margin-top: 0.25rem;
}

.login__btn:hover:not(:disabled) {
  background: var(--color-accent-hover);
  transform: translateY(-1px);
}

.login__btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}
</style>
