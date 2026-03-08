import { createRouter, createWebHistory } from "vue-router";
import LayoutCard from "../components/LayoutCard.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      component: LayoutCard,
    },
  ],
});

export default router;