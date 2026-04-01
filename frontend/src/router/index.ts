import { createRouter, createWebHistory } from "vue-router";
// import LandingPage from "@/pages/LandingPage.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      // component: LandingPage,
      component: () => import("@/pages/LandingPage.vue"), // route level code-splitting
    },
  ],
});

export default router;
