import { createRouter, createWebHistory } from "vue-router";
import { setupGuards } from "@/guards";

const routes = [
  { path: "/", redirect: "/article" },
  {
    name: "login",
    path: "/login",
    meta: { layout: false, auth: false },
    component: () => import("@/views/login/index.vue"),
  },
  {
    name: "category",
    path: "/category",
    meta: { layout: true, auth: true },
    component: () => import("@/views/category/index.vue"),
  },
  {
    name: "article",
    path: "/article",
    meta: { layout: true, auth: true },
    component: () => import("@/views/article/index.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.MODE === "production" ? "/admin/" : "/"),
  routes,
});

setupGuards(router);

export default router;
