<template>
  <div id="app">
    <LandingAnimation
      :z-index="100"
      intro-title="live in the moment"
      outro-title="yo"
      name-tag="Weave"
      dream-tag="Code & Life"
      motto-tag="Never Give Up"
      @begin="setState('isLanding', true)"
      @complete="setState('isLanding', false)"
    />

    <ClientOnly>
      <PageTransition
        ref="page-transition"
        :z-index="100"
        :rows="4"
        title="WEAVE"
        block-color="#000"
        title-color="#fff"
        title-size="7rem"
      />
    </ClientOnly>

    <ClientOnly>
      <StaggeredMenu
        logo-url="/favicon.ico"
        accent-color="#a3a3a3"
        position="top"
        open-menu-button-color="#fff"
        :colors="['#0a0a0a']"
        :items="menu.items"
        :social-items="menu.social"
      >
        <DitherVeil
          src="https://images.unsplash.com/photo-1737071371043-761e02b1ef95?q=80&w=1400&auto=format&fit=crop"
          ink-color="#0A0A0A"
        />
      </StaggeredMenu>
    </ClientOnly>

    <GlowCursor color="#d35fff" :linger="0.3" theme="light">
      <main>
        <NuxtPage
          :transition="{
            name: 'page-transition',
            mode: 'out-in',
            css: false,
            onBeforeLeave: () => lock(),
            onEnter: (_: any, done: () => void) => {
              pageTransition ? pageTransition.enter(done) : done();
              setState('isTransitioning', false);
            },
            onLeave: (_: any, done: () => void) => {
              pageTransition ? pageTransition.exit(done) : done();
              setState('isTransitioning', true);
            },
            onAfterEnter: () => unlock(),
            onEnterCancelled: () => unlock(),
            onLeaveCancelled: () => unlock(),
          }"
        />
      </main>

      <footer class="bg-[var(--bg-1)] p-10">
        <div class="flex flex-col gap-2 text-[var(--title)] text-center">
          <span>&copy; 2026 Hudson Lyo. All Rights Reserved.</span>
        </div>
      </footer>
    </GlowCursor>
  </div>
</template>

<script setup lang="ts">
import {
  LandingAnimation,
  PageTransition,
  StaggeredMenu,
  GlowCursor,
  DitherVeil,
} from "@weave/components";
import { siteVisit } from "~/apis/statistics";

const pageTransition = useTemplateRef("page-transition");

const { lock, unlock } = usePageTransition();
const { setState } = usePageState();

const menu = ref({
  items: [
    {
      label: "HOME",
      ariaLabel: "HOME",
      navigate: async () => await navigateTo("/"),
    },
    {
      label: "CATEGORY",
      ariaLabel: "CATEGORY",
      navigate: async () => await navigateTo("/category"),
    },
  ],
  social: [
    { label: "GitHub", link: "https://github.com/HudsonLyo" },
    { label: "GitTee", link: "https://gitee.com/lyo080" },
  ],
});

onNuxtReady(() => siteVisit());
</script>
