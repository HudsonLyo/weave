export default defineNuxtRouteMiddleware(async () => {
  await usePageTransition().wait();
});
