import { defineStore } from "pinia";
import { ref, computed } from "vue";
import api from "@/services/api";
import type { AuthResponse } from "@/types";

const TOKEN_KEY = "nexus_token";

export const useAuthStore = defineStore("auth", () => {
  // Restaura o token do localStorage ao recarregar a página
  const token = ref<string | null>(localStorage.getItem(TOKEN_KEY));

  const isAuthenticated = computed(() => !!token.value);

  async function login(email: string, password: string) {
    const { data } = await api.post<AuthResponse>("/auth/login", { email, password });
    token.value = data.access_token;
    localStorage.setItem(TOKEN_KEY, data.access_token);
  }

  function logout() {
    token.value = null;
    localStorage.removeItem(TOKEN_KEY);
  }

  return { token, isAuthenticated, login, logout };
});
