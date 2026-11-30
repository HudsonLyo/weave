import request from "@/utils/request";
import type { AuthLoginPayload, AuthLoginData } from "@weave/types";

export const fetchToken = (data: AuthLoginPayload) => {
  return request.post<AuthLoginData>("/auth/login", data);
};
