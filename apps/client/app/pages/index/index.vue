<template>
  <div id="index">
    <ClientOnly>
      <ScrollDriven
        :frame-count="183"
        :get-frame-file="getFrameFile"
        dashboard="/images/dashboard.webp"
      >
        <template v-if="!(getState('isLanding') || getState('isTransitioning'))" #header>
          <div class="flex flex-col justify-center items-center">
            <TechText
              style="height: 500px"
              intro="metrics"
              text="WEAVE"
              color="#f0f0f0"
              accent-color="#f0f0f0"
              reveal="letter"
              :font-size="224"
              :font-weight="700"
              :letter-spacing="0.1"
              sweep
              labels
              guides
            />
            <SplitFlapText
              :words="['AIM HIGH', 'NO PAIN NO GAIN', 'DO YOUR BEST', 'STEP BY STEP']"
              tile-style="minimal"
              align="center"
              order="center"
              text-color="#f0f0f0"
              :font-size="32"
              :gap="0"
              :depth="1"
            />
          </div>
        </template>
      </ScrollDriven>
    </ClientOnly>

    <section class="relative w-full h-[800px] bg-[var(--bg-1)]">
      <ClientOnly>
        <LightRays
          :click-pulse="false"
          :follow-mouse="false"
          :distortion="0.2"
          :haze="0.5"
          pulsating
          rays-color="#969696"
        />
      </ClientOnly>

      <div class="absolute inset-0 flex justify-center items-center gap-5">
        <div class="w-[700px] px-10 box-border">
          <div class="text-[var(--content)] leading-[2.5]">
            <span class="text-6xl font-bold">Hi</span>
            <span>，我是 Lyo ，前端生物圈某 NPC 。</span>
            <span>
              于国内强业务需求与国外强视觉设计中杂交而生的前端开发者，
              喜欢钻研新技术，乐于分享经验，也善于与人合作的有志但不多青年。
              当前物理活动范围主要在广州、清远，偶尔会喊上三五朋友到陌生城市流浪。 虚拟分身常出没于
              Github 、 TikTok 、 BiliBili 。 当前在向全栈开发转型，短期目标是成为架构师，得以在大
              AI 时代中保持竞争力，最终理想是成为数字游民。 期待与世界互动的方式，不只有电子设备。
            </span>
            <div class="flex gap-5 mt-5">
              <div
                class="w-[40px] h-[40px] cursor-pointer transition-transform hover:translate-y-[-5px]"
              >
                <a href="https://space.bilibili.com/240789982" target="_blank">
                  <NuxtImg
                    class="w-full h-full object-cover"
                    src="/icons/bilibili.svg"
                    loading="lazy"
                  />
                </a>
              </div>
              <div
                class="w-[40px] h-[40px] cursor-pointer transition-transform hover:translate-y-[-5px]"
              >
                <a href="https://gitee.com/lyo080" target="_blank">
                  <NuxtImg
                    class="w-full h-full object-cover"
                    src="/icons/gitee.svg"
                    loading="lazy"
                  />
                </a>
              </div>
              <div
                class="w-[40px] h-[40px] cursor-pointer transition-transform hover:translate-y-[-5px]"
              >
                <a href="https://github.com/HudsonLyo" target="_blank">
                  <NuxtImg
                    class="w-full h-full object-cover"
                    src="/icons/github.svg"
                    loading="lazy"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div class="xl:block hidden perspective-[1000px]">
          <div class="-rotate-y-[15deg] p-10 box-border">
            <ProfileCard
              name="Hudson Lyo"
              title="Frontend Developer"
              handle="lyo080"
              status="Available"
              avatar-url="/images/avatar.webp"
              icon-url="/images/code.webp"
            />
          </div>
        </div>
      </div>
    </section>

    <section
      class="relative bg-fixed bg-no-repeat bg-cover bg-[url('https://images.pexels.com/photos/461934/pexels-photo-461934.jpeg?h=480&w=720')] p-20"
    >
      <div class="w-full max-w-[1600px] mx-auto grid md:grid-cols-4 grid-cols-2 gap-20">
        <div
          v-for="item in statistics"
          :key="item.key"
          class="flex justify-center items-center flex-col gap-2"
        >
          <NuxtImg class="w-[40px] h-[40px] object-cover" :src="item.icon" loading="lazy" />
          <CountUp :to="item.count" class-name="text-3xl font-bold text-[var(--title)]" />
          <span class="text-sm text-[var(--title)]">{{ item.label }}</span>
        </div>
      </div>
    </section>

    <section class="bg-[var(--bg-1)] p-10">
      <div class="max-w-[1600px] mx-auto">
        <div class="text-center flex flex-col">
          <span class="lg:text-4xl text-2xl text-[var(--title)] font-bold mb-5">
            Latest Articles
          </span>
          <span class="lg:text-2xl text-lg text-[var(--content)] font-bold">
            I write to discover what I know.
          </span>
        </div>
        <div class="h-[600px] overflow-hidden">
          <InfiniteMenu
            :items="latestItems"
            :scale="3"
            @item-click="(item) => navigateTo(`/article/${item.id}`)"
          />
        </div>
      </div>
    </section>

    <section class="bg-[var(--bg-2)] p-10">
      <div class="max-w-[1600px] mx-auto">
        <div class="text-center flex flex-col">
          <span class="lg:text-4xl text-2xl text-[var(--title)] font-bold mb-5">
            My Expertise
          </span>
          <span class="lg:text-2xl text-lg text-[var(--content)] font-bold">
            An investment in knowledge pays the best interest.
          </span>
        </div>
        <ClientOnly>
          <div class="h-[500px]">
            <CircularGallery
              :items="[
                { image: '/images/html.webp', text: 'HTML' },
                { image: '/images/css.webp', text: 'CSS' },
                { image: '/images/javascript.webp', text: 'JavaScript' },
                { image: '/images/typescript.webp', text: 'TypeScript' },
                { image: '/images/vue.webp', text: 'Vue' },
                { image: '/images/nuxt.webp', text: 'Nuxt' },
                { image: '/images/nest.webp', text: 'Nest' },
              ]"
              :bend="1"
              :scroll-ease="0.02"
            />
          </div>
        </ClientOnly>
      </div>
    </section>

    <section class="bg-[var(--bg-1)] p-10 overflow-hidden">
      <div class="max-w-[1600px] mx-auto">
        <div class="text-center flex flex-col">
          <span class="lg:text-4xl text-2xl text-[var(--title)] font-bold mb-5">
            Look At The Exhibition
          </span>
          <span class="lg:text-2xl text-lg text-[var(--content)] font-bold">
            Every man’s memory is his private literature.
          </span>
        </div>
        <ClientOnly>
          <div class="h-[450px] flex justify-center items-center">
            <TearTicket
              image="https://images.pexels.com/photos/157252/pexels-photo-157252.jpeg?h=200&w=280"
              orientation="horizontal"
              :width="550"
              :stub-size="190"
              :height="300"
              @tear="async () => await navigateTo('/category')"
            >
              <div
                class="box-border flex justify-between items-center px-6 h-full"
                style="padding-top: calc(var(--tt-body-h) * var(--tt-span) - var(--tt-inset))"
              >
                <span class="text-[var(--content)]">Visit The Exhibition</span>
                <span class="text-[var(--content)]">Organized By Lyo</span>
              </div>
              <template #stub>
                <div class="h-full p-10 flex flex-col justify-between">
                  <div class="flex flex-col gap-3">
                    <span class="text-[var(--title)] font-bold text-lg">Admit One</span>
                    <span class="text-[var(--content)] text-sm">First come, first served. </span>
                    <span class="text-[var(--content)] text-sm">
                      No late entries will be accepted.
                    </span>
                  </div>
                  <div class="text-[var(--tip)] text-sm mt-auto">No. 10086</div>
                </div>
              </template>
            </TearTicket>
          </div>
        </ClientOnly>
      </div>
    </section>

    <section class="bg-[var(--bg-2)] p-10">
      <div class="max-w-[1600px] mx-auto">
        <div class="h-[300px] relative">
          <FallingText
            text="This is my digital sanctuary. I capture both the grit of coding and the grace of living—bugs untangled, architectures weighed, and quiet sparks from books, travels, and ordinary days. I’m not just writing code; I’m writing the story of me."
            :highlight-words="['sanctuary', 'coding', 'untangled', 'weighed', 'sparks', 'story']"
            class-name="lg:text-3xl text-xl text-[var(--content)]"
            trigger="click"
            :gravity="1"
            :mouse-constraint-stiffness="0.2"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Article, Statistics } from "@weave/types";
import {
  TechText,
  ScrollDriven,
  LightRays,
  CountUp,
  InfiniteMenu,
  FallingText,
  ProfileCard,
  CircularGallery,
  TearTicket,
  SplitFlapText,
} from "@weave/components";
import { fetchArticleLatest } from "~/apis/article";
import { fetchStatisticsMerge } from "~/apis/statistics";

const { getState } = usePageState();

const latest = ref<{
  count: number;
  list: Omit<Article, "content">[];
}>({
  count: 10,
  list: [],
});

const statistics = ref<
  {
    key: keyof Statistics;
    count: number;
    icon: string;
    label: string;
  }[]
>([
  { key: "visitors", count: 0, icon: "/icons/person.svg", label: "访客量" },
  { key: "visits", count: 0, icon: "/icons/visit.svg", label: "访问量" },
  { key: "articles", count: 0, icon: "/icons/article.svg", label: "文章量" },
  { key: "views", count: 0, icon: "/icons/view.svg", label: "浏览量" },
]);

const latestItems = computed(() => {
  return latest.value.list.map((item) => ({
    id: item.id,
    image: item.cover,
    title: item.title,
    description: item.summary,
  }));
});

const getFrameFile = async (index: number) => {
  const fileName = `frame_${(index + 1).toString().padStart(5, "0")}.webp`;
  return `/frames/${fileName}`;
};

const initialize = async () => {
  const count = latest.value.count;
  const { data: initData, error } = await useAsyncData(async () => {
    const [latestRes, statisticsRes] = await Promise.all([
      fetchArticleLatest({ count }),
      fetchStatisticsMerge(),
    ]);
    return { latestRes, statisticsRes };
  });
  if (error.value) createError(error.value);
  const { latestRes, statisticsRes } = initData.value || {};
  latest.value.list = latestRes?.data || [];
  statistics.value.forEach((item) => (item.count = statisticsRes?.data?.[item.key] || 0));
};

await initialize();
</script>
