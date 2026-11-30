<template>
  <div ref="page-animation" class="page-animation" :style="{ zIndex: props.zIndex - 1 }">
    <div
      v-for="item in props.rows"
      :key="`block-${item}`"
      ref="block"
      class="block"
      :style="{ backgroundColor: props.blockColor }"
    />

    <div class="text" :style="{ zIndex: props.zIndex }">
      <h1 ref="title" :style="{ color: props.titleColor, fontSize: props.titleSize }">
        {{ props.title }}
      </h1>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PageAnimationProps } from "./PageTransition";
import { onMounted, useTemplateRef, ref, onUnmounted } from "vue";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import SplitText from "gsap/SplitText";

const props = withDefaults(defineProps<PageAnimationProps>(), {
  rows: 4,
  title: "your title",
  blockColor: "#000",
  titleColor: "#fff",
  titleSize: "16px",
  zIndex: 100,
});

gsap.registerPlugin(CustomEase, SplitText);
CustomEase.create("hop", "0.9, 0, 0.1, 1");

const blocks = useTemplateRef<HTMLDivElement[]>("block");
const title = useTemplateRef<HTMLDivElement>("title");

let currentTl: gsap.core.Timeline;
const words = ref<Element[]>([]);
const splitText = ref<SplitText>();

const exit = (onComplete: () => void) => {
  if (!blocks.value?.length) return onComplete();
  currentTl?.kill();
  const tl = gsap.timeline({ onComplete });
  currentTl = tl;

  tl.set(blocks.value, {
    transformOrigin: "left center",
    scaleX: 0,
  });

  tl.set(words.value, { y: "100%" });

  tl.to(blocks.value, {
    scaleX: 1,
    duration: 1,
    ease: "hop",
    stagger: 0.075,
  });

  tl.to(
    words.value,
    {
      y: "0%",
      duration: 1,
      ease: "power4.out",
      stagger: 0.1,
    },
    "-=0.6",
  );
};

const enter = (onComplete: () => void) => {
  if (!blocks.value?.length) return onComplete();
  currentTl?.kill();
  const tl = gsap.timeline({ onComplete });
  currentTl = tl;

  tl.set(blocks.value, {
    transformOrigin: "right center",
    scaleX: 1,
  });

  tl.to(words.value, {
    y: "100%",
    duration: 1,
    ease: "power4.out",
    stagger: 0.1,
  });

  tl.to(
    blocks.value,
    {
      scaleX: 0,
      duration: 1,
      ease: "hop",
      stagger: 0.075,
    },
    "-=1",
  );
};

onMounted(() => {
  if (!title.value) return;
  splitText.value = new SplitText(title.value, {
    type: "words",
    wordsClass: "word",
    mask: "words",
  });
  words.value = splitText.value.words;
  gsap.set(words.value, { y: "100%" });
});

onUnmounted(() => {
  splitText.value?.revert();
});

defineExpose({ enter, exit });
</script>

<style scoped>
.page-animation {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  pointer-events: none;
}

.block {
  flex: 1;
  width: 100%;
  transform: scaleX(0);
  transform-origin: left center;
  will-change: transform;
  pointer-events: auto;
}

.text {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100svh;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: none;
}

.text h1 {
  font-weight: 500;
  letter-spacing: -3%;
  line-height: 1;
}

.text .word {
  transform: translateY(100%);
  will-change: transform;
}
</style>
