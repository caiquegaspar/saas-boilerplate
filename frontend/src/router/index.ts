import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/auth";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: () => import("@/pages/LandingPage.vue"),
    },
    {
      path: "/cadastro",
      name: "form",
      component: () => import("@/pages/FormPage.vue"),
    },
    {
      path: "/obrigado",
      name: "thankyou",
      component: () => import("@/pages/ThankYouPage.vue"),
    },
    {
      path: "/login",
      name: "login",
      component: () => import("@/pages/LoginPage.vue"),
    },
    {
      path: "/admin",
      name: "admin",
      component: () => import("@/pages/AdminDashboard.vue"),
      meta: { requiresAuth: true },
    },
    // Redireciona qualquer rota desconhecida para a landing
    {
      path: "/:pathMatch(.*)*",
      redirect: "/",
    },
  ],
});

// Guard de autenticação — protege /admin contra acesso sem token
router.beforeEach((to, _from, next) => {
  if (to.meta.requiresAuth) {
    const auth = useAuthStore();
    if (!auth.isAuthenticated) {
      return next({ name: "login" });
    }
  }
  next();
});

export default router;
