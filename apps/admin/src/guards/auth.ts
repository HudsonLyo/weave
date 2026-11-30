import type { Router } from "vue-router";
import { useAuth } from "@/hooks/useAuth";

const { getToken } = useAuth();

export function authGuard(router: Router) {
  router.beforeEach((to) => {
    const token = getToken();

    if (to.meta.auth && !token) {
      return { name: "login" };
    }

    if (to.name === "login" && token) {
      return { name: "article" };
    }

    return true;
  });
}
