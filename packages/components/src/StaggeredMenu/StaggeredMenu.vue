<template>
  <div class="sm-scope">
    <div
      :class="
        (className ? className + ' ' : '') +
        'staggered-menu-wrapper' +
        (isFixed ? ' fixed-wrapper' : '')
      "
      :style="accentColor ? { '--sm-accent': accentColor } : undefined"
      :data-position="position"
      :data-open="open || undefined"
    >
      <div ref="preLayersRef" class="sm-prelayers" aria-hidden="true">
        <div
          v-for="(color, index) in processedColors"
          :key="index"
          class="sm-prelayer"
          :style="{ background: color }"
        />
      </div>

      <nav class="staggered-menu-nav" aria-label="Main navigation nav">
        <div class="sm-logo" aria-label="Logo">
          <img
            :src="logoUrl"
            alt="Logo"
            class="sm-logo-img"
            :draggable="false"
            width="110"
            height="24"
          />
        </div>

        <button
          ref="toggleBtnRef"
          class="sm-toggle"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          :aria-expanded="open"
          aria-controls="staggered-menu-panel"
          @click="toggleMenu"
          type="button"
        >
          <span ref="textWrapRef" class="sm-toggle-textWrap" aria-hidden="true">
            <span ref="textInnerRef" class="sm-toggle-textInner">
              <span v-for="(line, index) in textLines" :key="index" class="sm-toggle-line">
                {{ line }}
              </span>
            </span>
          </span>
        </button>
      </nav>

      <aside
        id="staggered-menu-panel"
        ref="panelRef"
        class="staggered-menu-panel"
        style="-webkit-backdrop-filter: blur(12px)"
        :aria-hidden="!open"
      >
        <div class="sm-panel-inner">
          <div class="sm-panel-content">
            <slot />
          </div>

          <div class="sm-panel-menu">
            <ul class="sm-panel-list" role="list">
              <template v-if="items && items.length">
                <li v-for="(item, idx) in items" :key="item.label + idx" class="sm-panel-itemWrap">
                  <span
                    class="sm-panel-item"
                    :aria-label="item.ariaLabel"
                    @click="handleNavigate(item.navigate)"
                  >
                    <span class="sm-panel-itemLabel">
                      {{ item.label }}
                    </span>
                  </span>
                </li>
              </template>
              <li v-else class="sm-panel-itemWrap" aria-hidden="true">
                <span class="sm-panel-item">
                  <span class="sm-panel-itemLabel"> No items </span>
                </span>
              </li>
            </ul>

            <div
              v-if="displaySocials && socialItems && socialItems.length > 0"
              class="sm-socials"
              aria-label="Social links"
            >
              <h3 class="sm-socials-title">Socials</h3>
              <ul class="sm-socials-list" role="list">
                <li
                  v-for="(social, i) in socialItems"
                  :key="social.label + i"
                  class="sm-socials-item"
                >
                  <a
                    :href="social.link"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="sm-socials-link"
                  >
                    {{ social.label }}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { StaggeredMenuProps } from "./StaggeredMenu";
import { gsap } from "gsap";
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from "vue";

const props = withDefaults(defineProps<StaggeredMenuProps>(), {
  position: "right",
  colors: () => ["#9EF2B2", "#27FF64"],
  items: () => [],
  socialItems: () => [],
  displaySocials: true,
  displayItemNumbering: true,
  logoUrl: "",
  menuButtonColor: "#fff",
  openMenuButtonColor: "#fff",
  changeMenuColorOnOpen: true,
  accentColor: "#27FF64",
  isFixed: false,
  closeOnClickAway: true,
});

const open = ref(false);
const openRef = ref(false);

const panelRef = useTemplateRef("panelRef");
const preLayersRef = useTemplateRef("preLayersRef");
const preLayerElsRef = ref<HTMLElement[]>([]);

const textInnerRef = useTemplateRef("textInnerRef");
const textWrapRef = useTemplateRef("textWrapRef");
const textLines = ref<string[]>(["MENU", "CLOSE"]);

const openTlRef = ref<gsap.core.Timeline | null>(null);
const closeTweenRef = ref<gsap.core.Tween | null>(null);
const spinTweenRef = ref<gsap.core.Timeline | null>(null);
const textCycleAnimRef = ref<gsap.core.Tween | null>(null);
const colorTweenRef = ref<gsap.core.Tween | null>(null);
const toggleBtnRef = useTemplateRef("toggleBtnRef");
const busyRef = ref(false);
const itemEntranceTweenRef = ref<gsap.core.Tween | null>(null);

const processedColors = computed(() => {
  const raw =
    props.colors && props.colors.length ? props.colors.slice(0, 4) : ["#20251F", "#353F37"];
  const arr = [...raw];
  if (arr.length >= 3) {
    const mid = Math.floor(arr.length / 2);
    arr.splice(mid, 1);
  }
  return arr;
});

let gsapContext: gsap.Context | null = null;
let clickAwayHandler: ((e: MouseEvent) => void) | null = null;

const isVertical = () => props.position === "top" || props.position === "bottom";
const getOffscreen = () => (props.position === "left" || props.position === "top" ? -100 : 100);
const getAxis = (): "xPercent" | "yPercent" => (isVertical() ? "yPercent" : "xPercent");

const initializeGSAP = () => {
  gsapContext = gsap.context(() => {
    const panel = panelRef.value;
    const preContainer = preLayersRef.value;
    const textInner = textInnerRef.value;

    let preLayers: HTMLElement[] = [];
    if (preContainer) {
      preLayers = Array.from(preContainer.querySelectorAll(".sm-prelayer")) as HTMLElement[];
    }
    preLayerElsRef.value = preLayers;

    const offscreen = getOffscreen();
    const axis = getAxis();
    gsap.set([panel, ...preLayers], { [axis]: offscreen, opacity: 1 });

    if (preContainer) {
      gsap.set(preContainer, { xPercent: 0, opacity: 1 });
    }

    // gsap.set(plusH, { transformOrigin: "50% 50%", rotate: 0 });
    // gsap.set(plusV, { transformOrigin: "50% 50%", rotate: 90 });
    // gsap.set(icon, { rotate: 0, transformOrigin: "50% 50%" });
    gsap.set(textInner, { yPercent: 0 });

    if (toggleBtnRef.value) {
      gsap.set(toggleBtnRef.value, { color: props.menuButtonColor });
    }
  });
};

const buildOpenTimeline = (): gsap.core.Timeline | null => {
  const panel = panelRef.value;
  const layers = preLayerElsRef.value;
  if (!panel) return null;

  openTlRef.value?.kill();
  if (closeTweenRef.value) {
    closeTweenRef.value.kill();
    closeTweenRef.value = null;
  }
  itemEntranceTweenRef.value?.kill();

  const itemEls = Array.from(panel.querySelectorAll(".sm-panel-itemLabel")) as HTMLElement[];
  const numberEls = Array.from(
    panel.querySelectorAll(".sm-panel-list[data-numbering] .sm-panel-item"),
  ) as HTMLElement[];
  const socialTitle = panel.querySelector(".sm-socials-title") as HTMLElement | null;
  const socialLinks = Array.from(panel.querySelectorAll(".sm-socials-link")) as HTMLElement[];

  const offscreen = getOffscreen();
  const axis = getAxis();
  const layerStates = layers.map((el: HTMLElement) => ({
    el,
    start: offscreen,
  }));
  const panelStart = offscreen;

  if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
  if (numberEls.length) gsap.set(numberEls, { "--sm-num-opacity": 0 });
  if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
  if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

  const tl = gsap.timeline({ paused: true });

  layerStates.forEach((ls: { el: HTMLElement; start: number }, i: number) => {
    tl.fromTo(
      ls.el,
      { [axis]: ls.start },
      { [axis]: 0, duration: 0.5, ease: "power4.out" },
      i * 0.07,
    );
  });

  const lastTime = layerStates.length ? (layerStates.length - 1) * 0.07 : 0;
  const panelInsertTime = lastTime + (layerStates.length ? 0.08 : 0);
  const panelDuration = 0.65;

  tl.fromTo(
    panel,
    { [axis]: panelStart },
    { [axis]: 0, duration: panelDuration, ease: "power4.out" },
    panelInsertTime,
  );

  if (itemEls.length) {
    const itemsStart = panelInsertTime + panelDuration * 0.15;
    tl.to(
      itemEls,
      {
        yPercent: 0,
        rotate: 0,
        duration: 1,
        ease: "power4.out",
        stagger: { each: 0.1, from: "start" },
      },
      itemsStart,
    );
    if (numberEls.length) {
      tl.to(
        numberEls,
        {
          duration: 0.6,
          ease: "power2.out",
          "--sm-num-opacity": 1,
          stagger: { each: 0.08, from: "start" },
        },
        itemsStart + 0.1,
      );
    }
  }

  if (socialTitle || socialLinks.length) {
    const socialsStart = panelInsertTime + panelDuration * 0.4;
    if (socialTitle)
      tl.to(socialTitle, { opacity: 1, duration: 0.5, ease: "power2.out" }, socialsStart);
    if (socialLinks.length) {
      tl.to(
        socialLinks,
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: "power3.out",
          stagger: { each: 0.08, from: "start" },
          onComplete: () => {
            gsap.set(socialLinks, { clearProps: "opacity" });
          },
        },
        socialsStart + 0.04,
      );
    }
  }

  openTlRef.value = tl;
  return tl;
};

const playOpen = () => {
  if (busyRef.value) return;
  busyRef.value = true;
  const tl = buildOpenTimeline();
  if (tl) {
    tl.eventCallback("onComplete", () => {
      busyRef.value = false;
    });
    tl.play(0);
  } else {
    busyRef.value = false;
  }
};

const playClose = () => {
  openTlRef.value?.kill();
  openTlRef.value = null;
  itemEntranceTweenRef.value?.kill();

  const panel = panelRef.value;
  const layers = preLayerElsRef.value;
  if (!panel) return;

  const all: HTMLElement[] = [...layers, panel];
  closeTweenRef.value?.kill();

  const offscreen = getOffscreen();
  const axis = getAxis();
  closeTweenRef.value = gsap.to(all, {
    [axis]: offscreen,
    duration: 0.32,
    ease: "power3.in",
    overwrite: "auto",
    onComplete: () => {
      const itemEls = Array.from(panel.querySelectorAll(".sm-panel-itemLabel")) as HTMLElement[];
      if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });

      const numberEls = Array.from(
        panel.querySelectorAll(".sm-panel-list[data-numbering] .sm-panel-item"),
      ) as HTMLElement[];
      if (numberEls.length) gsap.set(numberEls, { "--sm-num-opacity": 0 });

      const socialTitle = panel.querySelector(".sm-socials-title") as HTMLElement | null;
      const socialLinks = Array.from(panel.querySelectorAll(".sm-socials-link")) as HTMLElement[];
      if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
      if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

      busyRef.value = false;
    },
  });
};

const animateColor = (opening: boolean) => {
  const btn = toggleBtnRef.value;
  if (!btn) return;
  colorTweenRef.value?.kill();
  if (props.changeMenuColorOnOpen) {
    const targetColor = opening ? props.openMenuButtonColor : props.menuButtonColor;
    colorTweenRef.value = gsap.to(btn, {
      color: targetColor,
      delay: 0.18,
      duration: 0.3,
      ease: "power2.out",
    });
  } else {
    gsap.set(btn, { color: props.menuButtonColor });
  }
};

const animateText = (opening: boolean) => {
  const inner = textInnerRef.value;
  if (!inner) return;

  textCycleAnimRef.value?.kill();

  const currentLabel = opening ? "MENU" : "CLOSE";
  const targetLabel = opening ? "CLOSE" : "MENU";
  const cycles = 3;

  const seq: string[] = [currentLabel];
  let last = currentLabel;
  for (let i = 0; i < cycles; i++) {
    last = last === "MENU" ? "CLOSE" : "MENU";
    seq.push(last);
  }
  if (last !== targetLabel) seq.push(targetLabel);
  seq.push(targetLabel);

  textLines.value = seq;
  gsap.set(inner, { yPercent: 0 });

  const lineCount = seq.length;
  const finalShift = ((lineCount - 1) / lineCount) * 100;

  textCycleAnimRef.value = gsap.to(inner, {
    yPercent: -finalShift,
    duration: 0.5 + lineCount * 0.07,
    ease: "power4.out",
  });
};

const handleNavigate = (event: () => void) => {
  event();
  closeMenu();
};

const closeMenu = () => {
  if (openRef.value) {
    openRef.value = false;
    open.value = false;
    props.onMenuClose?.();
    playClose();
    animateColor(false);
    animateText(false);
  }
};

const toggleMenu = () => {
  const target = !openRef.value;
  openRef.value = target;
  open.value = target;

  if (target) {
    props.onMenuOpen?.();
    playOpen();
  } else {
    props.onMenuClose?.();
    playClose();
  }

  // animateIcon(target);
  animateColor(target);
  animateText(target);
};

const bindClickAway = () => {
  unbindClickAway();
  if (!props.closeOnClickAway) return;
  clickAwayHandler = (event: MouseEvent) => {
    if (
      panelRef.value &&
      !panelRef.value.contains(event.target as Node) &&
      toggleBtnRef.value &&
      !toggleBtnRef.value.contains(event.target as Node)
    ) {
      closeMenu();
    }
  };
  document.addEventListener("mousedown", clickAwayHandler);
};

const unbindClickAway = () => {
  if (clickAwayHandler) {
    document.removeEventListener("mousedown", clickAwayHandler);
    clickAwayHandler = null;
  }
};

watch(open, (isOpen) => {
  if (isOpen && props.closeOnClickAway) {
    bindClickAway();
  } else {
    unbindClickAway();
  }
});

watch(
  () => [props.changeMenuColorOnOpen, props.menuButtonColor, props.openMenuButtonColor] as const,
  () => {
    if (toggleBtnRef.value) {
      if (props.changeMenuColorOnOpen) {
        const targetColor = openRef.value ? props.openMenuButtonColor : props.menuButtonColor;
        gsap.set(toggleBtnRef.value, { color: targetColor });
      } else {
        gsap.set(toggleBtnRef.value, { color: props.menuButtonColor });
      }
    }
  },
);

watch(
  () => [props.menuButtonColor, props.position] as const,
  () => {
    nextTick(() => {
      gsapContext?.revert();
      initializeGSAP();
    });
  },
);

onMounted(() => {
  nextTick(() => {
    initializeGSAP();
  });
});

onBeforeUnmount(() => {
  unbindClickAway();
  openTlRef.value?.kill();
  closeTweenRef.value?.kill();
  spinTweenRef.value?.kill();
  textCycleAnimRef.value?.kill();
  colorTweenRef.value?.kill();
  itemEntranceTweenRef.value?.kill();
  gsapContext?.revert();
});
</script>

<style scoped>
.sm-scope {
  position: relative;
  width: 100%;
  height: 100%;
}

.sm-scope .staggered-menu-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 40;
  pointer-events: none;
}

.sm-scope .staggered-menu-wrapper.fixed-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: 40;
  overflow: hidden;
}

.sm-scope .staggered-menu-nav {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2em;
  background: transparent;
  pointer-events: none;
  z-index: 20;
  box-sizing: border-box;
}

.sm-scope .staggered-menu-nav > * {
  pointer-events: auto;
}

.sm-scope .sm-logo {
  display: flex;
  align-items: center;
  user-select: none;
}

.sm-scope .sm-logo-img {
  display: block;
  height: 32px;
  width: auto;
  object-fit: contain;
}

.sm-scope .sm-toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: transparent;
  border: none;
  cursor: pointer;
  color: #e9e9ef;
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1;
  overflow: visible;
}

.sm-scope .sm-toggle:focus-visible {
  outline: 2px solid #ffffffaa;
  outline-offset: 4px;
  border-radius: 4px;
}

.sm-scope .sm-toggle-textWrap {
  position: relative;
  margin-right: 0.5em;
  display: inline-block;
  height: 1em;
  overflow: hidden;
  white-space: nowrap;
  width: var(--sm-toggle-width, auto);
  min-width: var(--sm-toggle-width, auto);
}

.sm-scope .sm-toggle-textInner {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.sm-scope .sm-toggle-line {
  display: block;
  height: 1em;
  line-height: 1;
}

.sm-scope .sm-icon {
  position: relative;
  width: 14px;
  height: 14px;
  flex: 0 0 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  will-change: transform;
}

.sm-scope .sm-panel-itemWrap {
  position: relative;
  overflow: hidden;
  line-height: 1;
}

.sm-scope .sm-icon-line {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 100%;
  height: 2px;
  background: currentColor;
  border-radius: 2px;
  transform: translate(-50%, -50%);
  will-change: transform;
}

.sm-scope .staggered-menu-panel {
  position: fixed;
  top: 0;
  bottom: 0;
  right: 0;
  width: 100%;
  height: 100%;
  background: #0a0a0a;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  padding: 6em 2em 2em 2em;
  box-sizing: border-box;
  z-index: 10;
  pointer-events: auto;
  overflow: hidden;
}

.sm-scope [data-position="left"] .staggered-menu-panel {
  right: auto;
  left: 0;
}

.sm-scope [data-position="top"] .staggered-menu-panel {
  bottom: auto;
  top: 0;
  left: 0;
  right: 0;
}

.sm-scope [data-position="bottom"] .staggered-menu-panel {
  top: auto;
  bottom: 0;
  left: 0;
  right: 0;
}

.sm-scope .sm-prelayers {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: clamp(260px, 38vw, 420px);
  pointer-events: none;
  z-index: 5;
}

.sm-scope [data-position="left"] .sm-prelayers {
  right: auto;
  left: 0;
}

.sm-scope [data-position="top"] .sm-prelayers,
.sm-scope [data-position="bottom"] .sm-prelayers {
  top: auto;
  bottom: auto;
  left: 0;
  right: 0;
  width: 100%;
  height: clamp(260px, 38vh, 420px);
}

.sm-scope [data-position="top"] .sm-prelayers {
  top: 0;
}

.sm-scope [data-position="bottom"] .sm-prelayers {
  bottom: 0;
}

.sm-scope .sm-prelayer {
  position: absolute;
  top: 0;
  right: 0;
  height: 100%;
  width: 100%;
  transform: translateX(0);
}

.sm-scope .sm-panel-inner {
  flex: 1;
  display: flex;
  justify-content: space-between;
  gap: 1.25rem;
}

.sm-scope .sm-socials {
  box-sizing: border-box;
  margin-top: auto;
  display: flex;
  flex-direction: column;
  align-items: end;
  gap: 0.75rem;
}

.sm-scope .sm-socials-title {
  margin: 0;
  font-size: 1rem;
  font-weight: 500;
  color: var(--sm-accent, #27ff64);
}

.sm-scope .sm-socials-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.sm-scope .sm-socials-list .sm-socials-link {
  opacity: 1;
  transition: opacity 0.3s ease;
}

.sm-scope .sm-socials-list:hover .sm-socials-link:not(:hover) {
  opacity: 0.35;
}

.sm-scope .sm-socials-list:focus-within .sm-socials-link:not(:focus-visible) {
  opacity: 0.35;
}

.sm-scope .sm-socials-list .sm-socials-link:hover,
.sm-scope .sm-socials-list .sm-socials-link:focus-visible {
  opacity: 1;
}

.sm-scope .sm-socials-link:focus-visible {
  outline: 2px solid var(--sm-accent, #27ff64);
  outline-offset: 3px;
}

.sm-scope .sm-socials-link {
  font-size: 1.2rem;
  font-weight: 500;
  color: #fff;
  text-decoration: none;
  position: relative;
  padding: 2px 0;
  display: inline-block;
  transition:
    color 0.3s linear,
    opacity 0.3s linear;
}

.sm-scope .sm-socials-link:hover {
  color: var(--sm-accent, #27ff64);
}

.sm-scope .sm-panel-content {
  flex: 1;
}

.sm-scope .sm-panel-menu {
  width: fit-content;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  flex-grow: 0;
}

.sm-scope .sm-panel-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  text-align: right;
}

.sm-scope .sm-panel-item {
  position: relative;
  color: #fff;
  font-weight: 600;
  font-size: 4.5rem;
  cursor: pointer;
  line-height: 1;
  letter-spacing: -2px;
  text-transform: uppercase;
  transition:
    background 0.15s linear,
    color 0.15s linear;
  display: inline-block;
  text-decoration: none;
  /* padding-right: 1.4em; */
}

.sm-scope .sm-panel-itemLabel {
  display: inline-block;
  will-change: transform;
  transform-origin: 50% 100%;
}

.sm-scope .sm-panel-item:hover {
  color: var(--sm-accent, #27ff64);
}

.sm-scope .sm-panel-list[data-numbering] {
  counter-reset: smItem;
}

/* .sm-scope .sm-panel-list[data-numbering] .sm-panel-item::after {
  counter-increment: smItem;
  content: counter(smItem, decimal-leading-zero);
  position: absolute;
  top: 0.1em;
  right: 3.2em;
  font-size: 18px;
  font-weight: 400;
  color: var(--sm-accent, #27ff64);
  letter-spacing: 0;
  pointer-events: none;
  user-select: none;
  opacity: var(--sm-num-opacity, 0);
} */

@media (max-width: 1024px) {
  .sm-scope .staggered-menu-panel {
    width: 100%;
    left: 0;
    right: 0;
  }
  .sm-scope .sm-panel-menu {
    width: 100%;
  }
  .sm-scope .sm-panel-content {
    display: none;
  }
}

@media (max-width: 640px) {
  .sm-scope .staggered-menu-panel {
    width: 100%;
    left: 0;
    right: 0;
  }
  .sm-scope .sm-panel-menu {
    width: 100%;
  }
  .sm-scope .sm-panel-content {
    display: none;
  }
}
</style>
