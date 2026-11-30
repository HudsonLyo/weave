<template>
  <div class="hero">
    <canvas class="hero__canvas" ref="canvas" />
    <div class="hero__overlay" />
    <div class="hero__header-wrapper">
      <div ref="header" class="hero__header">
        <slot name="header" />
      </div>
    </div>

    <div class="hero__dashboard-wrapper">
      <div ref="dashboard" class="hero__dashboard">
        <img class="hero__dashboard-img" :src="props.dashboard" alt="dashboard" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { ScrollDrivenProps } from "./ScrollDriven";
import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { onMounted, onUnmounted, useTemplateRef } from "vue";

const props = defineProps<ScrollDrivenProps>();

const canvas = useTemplateRef<HTMLCanvasElement>("canvas");

const header = useTemplateRef<HTMLDivElement>("header");

const dashboard = useTemplateRef<HTMLDivElement>("dashboard");

gsap.registerPlugin(ScrollTrigger);

let scrollTriggerInstance: ScrollTrigger | null = null;

const lenis = new Lenis();

let context: CanvasRenderingContext2D | null = null;

let images: HTMLImageElement[] = [];

let videoFrames = { frame: 0 };

const frameCount = props.frameCount;

const setCanvasSize = () => {
  const pixelRatio = window.devicePixelRatio || 1;
  canvas.value!.width = window.innerWidth * pixelRatio;
  canvas.value!.height = window.innerHeight * pixelRatio;
  canvas.value!.style.width = `${window.innerWidth}px`;
  canvas.value!.style.height = `${window.innerHeight}px`;
  context?.scale(pixelRatio, pixelRatio);
};

const render = () => {
  const canvasWidth = window.innerWidth;
  const canvasHeight = window.innerHeight;

  context?.clearRect(0, 0, canvasWidth, canvasHeight);

  const img = images[videoFrames.frame];

  if (img && img.complete && img.naturalWidth > 0) {
    const imageAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = canvasWidth / canvasHeight;
    let drawWidth, drawHeight, drawX, drawY;

    if (imageAspect > canvasAspect) {
      drawHeight = canvasHeight;
      drawWidth = drawHeight * imageAspect;
      drawX = (canvasWidth - drawWidth) / 2;
      drawY = 0;
    } else {
      drawWidth = canvasWidth;
      drawHeight = drawWidth / imageAspect;
      drawX = 0;
      drawY = (canvasHeight - drawHeight) / 2;
    }

    context?.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  }
};

const createScrollTrigger = () => {
  scrollTriggerInstance = ScrollTrigger.create({
    trigger: ".hero",
    start: "top top",
    end: `+=${window.innerHeight * 7}px`,
    pin: true,
    pinSpacing: true,
    scrub: 1,
    onUpdate: (self) => {
      const progress = self.progress;
      const animationProgress = Math.min(progress / 0.9, 1);
      const targetFrame = Math.round(animationProgress * (frameCount - 1));
      videoFrames.frame = targetFrame;
      render();

      if (progress <= 0.5) {
        const zProgress = progress / 0.5;
        const translateZ = zProgress * -500;

        let opacity = 1;
        if (progress >= 0.2) {
          const fadeProgress = Math.min((progress - 0.2) / (0.5 - 0.2), 1);
          opacity = 1 - fadeProgress;
        }

        gsap.set(header.value, {
          transform: `translateZ(${translateZ}px)`,
          opacity,
        });
      } else {
        gsap.set(header.value, { opacity: 0 });
      }

      if (progress < 0.6) {
        gsap.set(dashboard.value, {
          transform: "translateZ(1000px)",
          opacity: 0,
        });
      } else if (progress >= 0.6 && progress <= 0.9) {
        const imgProgress = (progress - 0.6) / (0.9 - 0.6);
        const translateZ = 1000 - imgProgress * 1000;
        let opacity = 0;

        if (progress <= 0.8) {
          const opacityProgress = (progress - 0.6) / 0.2;
          opacity = opacityProgress;
        } else {
          opacity = 1;
        }

        gsap.set(dashboard.value, {
          transform: `translateZ(${translateZ}px)`,
          opacity,
        });
      } else {
        gsap.set(dashboard.value, {
          transform: "translateZ(0px)",
          opacity: 1,
        });
      }
    },
  });
};

const handleResize = () => {
  setCanvasSize();
  render();
  ScrollTrigger.refresh();
};

const rafUpdate = (time: number) => {
  lenis.raf(time * 1000);
};

onMounted(async () => {
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(rafUpdate);
  gsap.ticker.lagSmoothing(0);
  context = canvas.value!.getContext("2d");
  setCanvasSize();
  let imagesToLoad = frameCount;
  const imageOnLoad = () => {
    imagesToLoad--;
    if (imagesToLoad) return;
    render();
    createScrollTrigger();
  };
  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.onload = () => imageOnLoad();
    img.onerror = () => imageOnLoad();
    img.src = await props.getFrameFile(i);
    images.push(img);
  }
  window.addEventListener("resize", handleResize);
});

onUnmounted(() => {
  gsap.ticker.remove(rafUpdate);
  scrollTriggerInstance?.kill(true);
  scrollTriggerInstance = null;
  context = null;
  lenis.off("scroll", ScrollTrigger.update);
  lenis.destroy();
  window.removeEventListener("resize", handleResize);
});
</script>

<style scoped>
.hero {
  position: relative;
  width: 100%;
  height: 100svh;
  overflow: hidden;
}

.hero__canvas {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background-color: #000;
  opacity: 0.4;
}

.hero__header-wrapper {
  width: 100%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  transform-style: preserve-3d;
  perspective: 1000px;
}

.hero__header {
  text-align: center;
  transform-origin: center;
  will-change: transform, opacity;
  padding-left: 1.25rem;
  padding-right: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.hero__dashboard-wrapper {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 50%;
  transform-style: preserve-3d;
  perspective: 1000px;
}

.hero__dashboard {
  position: relative;
  width: 100%;
  height: 100%;
  transform: translateZ(1000px);
  opacity: 0;
  will-change: transform, opacity;
}

.hero__dashboard-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
