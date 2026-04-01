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
    <form class="login__form" @submit.prevent="submit">
      <h1 class="login__title">NEXUS Admin</h1>

      <div class="login__field">
        <label for="email">E-mail</label>
        <input
          id="email"
          v-model="email"
          type="email"
          required
          autocomplete="email"
          placeholder="admin@nexus.com"
        />
      </div>

      <div class="login__field">
        <label for="password">Senha</label>
        <input
          id="password"
          v-model="password"
          type="password"
          required
          autocomplete="current-password"
        />
      </div>

      <p v-if="error" class="login__error">{{ error }}</p>

      <button type="submit" :disabled="loading" class="login__btn">
        {{ loading ? "Entrando…" : "Entrar" }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.login {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}

.login__form {
  width: 100%;
  max-width: 360px;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.login__title {
  font-size: 1.5rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 0.5rem;
}

.login__field {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.login__field label {
  font-size: 0.875rem;
  font-weight: 500;
}

.login__field input {
  padding: 0.625rem 0.875rem;
  border: 1px solid currentColor;
  border-radius: 0.5rem;
  font-size: 1rem;
  opacity: 0.8;
  background: transparent;
}

.login__field input:focus {
  outline: none;
  opacity: 1;
}

.login__error {
  font-size: 0.875rem;
  color: #e53e3e;
  text-align: center;
}

.login__btn {
  padding: 0.75rem;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  background: currentColor;
  transition: opacity 0.15s;
}

.login__btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.login__btn:hover:not(:disabled) {
  opacity: 0.85;
}
</style>
