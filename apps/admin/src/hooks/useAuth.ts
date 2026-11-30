import { ref } from "vue";
import { fetchToken } from "@/apis/login";
import type { AuthLoginPayload } from "@weave/types";

const accessToken = ref("");

export function useAuth() {
  const getToken = () => {
    return accessToken.value;
  };

  const setToken = async (payload: AuthLoginPayload) => {
    const { data } = await fetchToken(payload);
    accessToken.value = data.data?.accessToken || "";
  };

  const clearToken = () => {
    accessToken.value = "";
  };

  return {
    getToken,
    setToken,
    clearToken,
  };
}
