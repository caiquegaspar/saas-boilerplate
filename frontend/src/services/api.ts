import axios from "axios";
import { useAuthStore } from "@/stores/auth";

// Instância Axios compartilhada por todos os services.
// Centralizar aqui evita repetir baseURL e headers em cada chamada.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
});

// Injeta o token JWT em todas as requisições autenticadas.
// O token vem do authStore — sempre atualizado automaticamente.
api.interceptors.request.use((config) => {
  const auth = useAuthStore();
  if (auth.token) {
    config.headers.Authorization = `Bearer ${auth.token}`;
  }
  return config;
});

// Redireciona para /login quando o token expirar ou for inválido.
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      const auth = useAuthStore();
      auth.logout();
      window.location.href = "/login";
    }
    return Promise.reject(err);
  },
);

export default api;
