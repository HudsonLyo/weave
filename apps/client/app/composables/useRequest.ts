let request: ReturnType<typeof createRequest> | null;

const createRequest = () => {
  const config = useRuntimeConfig();
  return $fetch.create({
    baseURL: `${config.public.baseURL}/api`,
    timeout: 3000,
    onRequest: () => {},
    onResponse: (fetchContext) => {
      const { response } = fetchContext;

      if (!(response.status >= 200 && response.status < 300)) throw new Error(response.statusText);
    },
    onResponseError: () => {},
  });
};

export const useRequest = () => (request ??= createRequest());
