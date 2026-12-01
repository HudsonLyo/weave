<template>
  <div id="landing-animation">
    <div class="preloader" :style="{ zIndex: props.zIndex }">
      <div class="intro-title">
        <h1 ref="preload-intro-title">{{ props.introTitle }}</h1>
      </div>
      <div class="outro-title">
        <h1 ref="preload-outro-title">{{ props.outroTitle }}</h1>
      </div>
    </div>
    <div class="split-overlay" :style="{ zIndex: props.zIndex - 1 }">
      <div class="intro-title">
        <h1 ref="split-intro-title">{{ props.introTitle }}</h1>
      </div>
      <div class="outro-title">
        <h1 ref="split-outro-title">{{ props.outroTitle }}</h1>
      </div>
    </div>
    <div class="tags-overlay" :style="{ zIndex: props.zIndex }">
      <div class="tag tag-first">
        <p ref="name-tag">{{ props.nameTag }}</p>
      </div>
      <div class="tag tag-second">
        <p ref="dream-tag">{{ props.dreamTag }}</p>
      </div>
      <div class="tag tag-third">
        <p ref="motto-tag">{{ props.mottoTag }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { LandingAnimationProps } from "./LandingAnimation";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { SplitText } from "gsap/SplitText";
import { useTemplateRef, ref, onMounted, onUnmounted } from "vue";

const props = withDefaults(defineProps<LandingAnimationProps>(), {
  introTitle: "your intro title",
  outroTitle: "your outro title",
  nameTag: "your name",
  dreamTag: "your dream",
  mottoTag: "your motto",
  zIndex: 100,
});

const emits = defineEmits(["begin", "complete"]);

gsap.registerPlugin(CustomEase, SplitText);

CustomEase.create("hop", ".8,0,.3,1");

const tl = gsap.timeline({ defaults: { ease: "hop" } });

const splitTextElements = ref<SplitText[]>([]);

const preloadIntroTitle = useTemplateRef<HTMLHeadingElement>("preload-intro-title");

const preloadOutroTitle = useTemplateRef<HTMLHeadingElement>("preload-outro-title");

const splitIntroTitle = useTemplateRef<HTMLHeadingElement>("split-intro-title");

const splitOutroTitle = useTemplateRef<HTMLHeadingElement>("split-outro-title");

const nameTag = useTemplateRef<HTMLParagraphElement>("name-tag");

const dreamTag = useTemplateRef<HTMLParagraphElement>("dream-tag");

const mottoTag = useTemplateRef<HTMLParagraphElement>("motto-tag");

const splitTextElement = (
  element: HTMLElement | null,
  type = "words,chars",
  addFirstChar = false,
) => {
  const splitText = new SplitText(element, {
    type,
    wordsClass: "word",
    charsClass: "char",
  });

  if (type.includes("chars")) {
    splitText.chars.forEach((char, index) => {
      const originalText = char.textContent;
      char.innerHTML = `<span>${originalText}</span>`;
      if (addFirstChar && index === 0) char.classList.add("first-char");
    });
  }

  return splitText;
};

const createSplitText = () => {
  const splitTextOptions = [
    {
      element: preloadIntroTitle.value,
      type: "words,chars",
      addFirstChar: true,
    },
    {
      element: preloadOutroTitle.value,
      type: undefined,
      addFirstChar: false,
    },
    {
      element: splitIntroTitle.value,
      type: "words,chars",
      addFirstChar: true,
    },
    {
      element: splitOutroTitle.value,
      type: undefined,
      addFirstChar: false,
    },
    {
      element: nameTag.value,
      type: "words",
      addFirstChar: false,
    },
    {
      element: dreamTag.value,
      type: "words",
      addFirstChar: false,
    },
    {
      element: mottoTag.value,
      type: "words",
      addFirstChar: false,
    },
  ];

  splitTextOptions.forEach((option) => {
    const splitText = splitTextElement(option.element, option.type, option.addFirstChar);
    splitTextElements.value.push(splitText);
  });
};

const initAnimation = () => {
  const isMobile = window.innerWidth <= 600;
  const isTablet = !isMobile && window.innerWidth <= 1000;
  const responsive = (mobile: string, tablet: string, desktop: string) =>
    isMobile ? mobile : isTablet ? tablet : desktop;

  gsap.set(
    [".split-overlay .intro-title .first-char span", ".split-overlay .outro-title .char span"],
    { y: "0%" },
  );

  gsap.set(".split-overlay .intro-title .first-char", {
    x: responsive("5.5rem", "9.5rem", "20rem"),
    y: responsive("-0.6rem", "-1rem", "-2.75rem"),
    fontWeight: "900",
    scale: 0.75,
  });

  gsap.set(".split-overlay .outro-title .char", {
    x: responsive("-4.8rem", "-2rem", "-7rem"),
    fontSize: responsive("3.6rem", "6rem", "14rem"),
    fontWeight: "500",
  });

  gsap.set([".preloader h1", ".split-overlay h1", ".tag p"], {
    visibility: "visible",
  });

  const tags: HTMLElement[] = gsap.utils.toArray(".tag");

  tags.forEach((tag, index) => {
    tl.to(
      tag.querySelectorAll("p .word"),
      {
        y: "0%",
        duration: 0.75,
      },
      0.5 + index * 0.1,
    );
  });

  emits("begin");

  tl.to(
    ".preloader .intro-title .char span",
    {
      y: "0%",
      duration: 0.75,
      stagger: 0.05,
    },
    0.5,
  )
    .to(
      ".preloader .intro-title .char:not(.first-char) span",
      {
        y: "100%",
        duration: 0.75,
        stagger: 0.05,
      },
      2,
    )
    .to(
      ".preloader .outro-title .char span",
      {
        y: "0%",
        duration: 0.75,
        stagger: 0.0075,
      },
      2.5,
    )
    .to(
      ".preloader .intro-title .first-char",
      {
        x: responsive("7rem", "12rem", "26.25rem"),
        duration: 1,
      },
      3.5,
    )
    .to(
      ".preloader .outro-title .char",
      {
        x: responsive("-4.8rem", "-2rem", "-7rem"),
        duration: 1,
      },
      3.5,
    )
    .to(
      ".preloader .intro-title .first-char",
      {
        x: responsive("5.5rem", "9.5rem", "20rem"),
        y: responsive("-0.6rem", "-1rem", "-2.75rem"),
        fontWeight: "900",
        scale: 0.75,
        duration: 0.75,
      },
      4.5,
    )
    .to(
      ".preloader .outro-title .char",
      {
        x: responsive("-4.8rem", "-2rem", "-7rem"),
        fontSize: responsive("3.6rem", "6rem", "14rem"),
        fontWeight: "500",
        duration: 0.75,
        onComplete: () => {
          gsap.set(".preloader", {
            clipPath: "polygon(0 0, 100% 0, 100% 50%, 0 50%)",
          });
          gsap.set(".split-overlay", {
            clipPath: "polygon(0 50%, 100% 50%, 100% 100%, 0 100%)",
          });
        },
      },
      4.5,
    );

  tags.forEach((tag, index) => {
    tl.to(
      tag.querySelectorAll("p .word"),
      {
        y: "100%",
        duration: 0.75,
      },
      5.5 + index * 0.1,
    );
  });

  tl.to(
    [".preloader", ".split-overlay"],
    {
      y: (i) => (i === 0 ? "-50%" : "50%"),
      duration: 1,
    },
    6,
  ).to("#landing-animation", {
    display: "none",
    duration: 0,
    onComplete: () => emits("complete"),
  });
};

onMounted(() => {
  createSplitText();
  initAnimation();
});

onUnmounted(() => {
  splitTextElements.value.forEach((splitText) => splitText.revert());
  splitTextElements.value = [];
  tl.kill();
});
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

h1 {
  text-transform: uppercase;
  font-size: 6rem;
  font-weight: 600;
  line-height: 1;
}

p {
  text-transform: uppercase;
  font-size: 13px;
  font-weight: 500;
}

.preloader,
.split-overlay,
.tags-overlay {
  position: fixed;
  width: 100vw;
  height: 100svh;
}

.preloader,
.split-overlay {
  background-color: #000;
  color: #ffffff;
}

.preloader h1,
.split-overlay h1,
.tag p {
  visibility: hidden;
}

.intro-title {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  text-align: center;
}

.outro-title {
  position: absolute;
  top: 50%;
  left: calc(50% + 10rem);
  transform: translate(-50%, -50%);
}

.tag {
  position: absolute;
  width: max-content;
  color: #5a5a5a;
  overflow: hidden;
}

.tag-first {
  top: 15%;
  left: 15%;
}

.tag-second {
  bottom: 15%;
  left: 25%;
}

.tag-third {
  bottom: 30%;
  right: 15%;
}

.intro-title :deep(.char),
.outro-title :deep(.char) {
  position: relative;
  display: inline-block;
  overflow: hidden;
  margin-top: 0.75rem;
}

.intro-title :deep(.char span),
.outro-title :deep(.char span),
.tag :deep(p .word) {
  position: relative;
  display: inline-block;
  transform: translateY(-100%);
  will-change: transform;
}

.intro-title :deep(.first-char) {
  transform-origin: top left;
}

@media (max-width: 1000px) {
  h1 {
    font-size: 2.5rem;
  }

  .outro-title {
    left: calc(50% + 4rem);
  }

  .intro-title :deep(.char),
  .outro-title :deep(.char) {
    margin-top: 0.5rem;
  }
}

@media (max-width: 600px) {
  h1 {
    font-size: 1.5rem;
  }

  .outro-title {
    left: calc(50% + 6rem);
  }

  .intro-title :deep(.char),
  .outro-title :deep(.char) {
    margin-top: 0.5rem;
  }
}
</style>
