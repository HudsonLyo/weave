const pageState = ref({
  isLanding: false,
  isTransitioning: false,
});

export const usePageState = () => {
  const getState = (key: keyof typeof pageState.value) => pageState.value[key];

  const setState = (key: keyof typeof pageState.value, value: boolean) => {
    pageState.value[key] = value;
  };

  return { getState, setState };
};
