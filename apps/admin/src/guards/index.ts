import type { Router } from "vue-router";
import { authGuard } from "./auth";

export function setupGuards(router: Router) {
  authGuard(router);
}
