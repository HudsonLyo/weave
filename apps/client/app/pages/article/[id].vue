<template>
  <div id="article">
    <section
      class="relative h-[350px] bg-[url('https://images.pexels.com/photos/108792/pexels-photo-108792.jpeg')] bg-blend-darken bg-[var(--mask)]/40 bg-no-repeat bg-cover bg-center"
    >
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div class="lg:text-8xl text-6xl font-bold text-[var(--title)] mb-5">ARTICLE</div>
        <div class="lg:text-lg text-base text-[var(--title)]">「行是知之始，知是行之成」</div>
      </div>
    </section>

    <div class="p-10 box-border relative">
      <div class="absolute inset-0">
        <Lightfall
          :streak-width="0.2"
          :speed="0.3"
          :background-glow="0"
          :mouse-interaction="false"
        />
      </div>

      <div class="relative max-w-[1400px] mx-auto z-10">
        <div class="flex gap-5">
          <div class="sticky top-[20px] min-w-[250px] max-w-[250px] h-fit xl:block hidden">
            <!-- <div class="bg-[var(--surface)] rounded-lg p-2 mb-5">
              <div
                class="font-bold border-b border-[var(--division)] py-2 mb-2 text-[var(--title-reversal)]"
              >
                CATEGORY
              </div>
              <div class="overscroll-contain flex flex-col gap-2 max-h-[300px] overflow-auto">
                <div
                  v-for="i in 12"
                  :key="i"
                  class="cursor-pointer p-2 rounded-lg hover:bg-[var(--mask)]/10 text-[var(--content-reversal)"
                >
                  分类{{ i }}
                </div>
              </div>
            </div> -->

            <div v-if="recommend.list.length" class="bg-[var(--surface)] rounded-lg p-2">
              <div
                class="font-bold border-b border-[var(--division)] py-2 mb-2 text-[var(--title-reversal)]"
              >
                RECOMMEND
              </div>
              <div
                class="overscroll-contain flex flex-col gap-2 min-h-[300px] max-h-[300px] overflow-auto"
              >
                <template v-for="(item, index) in recommend.list" :key="`recommend-${item.id}`">
                  <NuxtLink :to="`/article/${item.id}`">
                    <div
                      class="cursor-pointer hover:bg-[var(--mask)]/10 p-2 rounded-lg text-[var(--content-reversal)"
                    >
                      {{ index + 1 }}. {{ item.title }}
                    </div>
                  </NuxtLink>
                </template>
              </div>
            </div>
          </div>

          <div class="relative flex-1">
            <div class="rounded-lg p-5 bg-[var(--surface)]">
              <div class="flex flex-col gap-4 border-b border-[var(--division)] pb-5">
                <div class="text-6xl font-bold text-[var(--title-reversal)]">
                  {{ article.title }}
                </div>
                <div class="text-2xl text-[var(--content-reversal)] wrap-anywhere">
                  {{ article.summary }}
                </div>
                <div class="text-lg text-[var(--tip-reversal)]">
                  Posted by HudsonLyo on {{ new Date(article.createdAt).toDateString() }}
                </div>

                <div class="text-sm flex gap-5 text-[var(--tip-reversal)]">
                  <span> 上次更新：{{ new Date(article.updatedAt).toLocaleDateString() }} </span>
                  <span> 阅读量：{{ article.viewCount }} </span>
                </div>
              </div>

              <MdPreview :editor-id="`article-${article.id}`" :model-value="article.content" />
            </div>
          </div>

          <div
            class="xl:block hidden bg-[var(--surface)] sticky top-[20px] min-w-[250px] max-w-[250px] h-fit rounded-lg p-2 text-[var(--title-reversal)]"
          >
            <div class="font-bold border-b border-[var(--division)] py-2 mb-2">CATALOG</div>
            <MdCatalog :editor-id="`article-${article.id}`" scroll-element="html" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Article } from "@weave/types";
import { MdPreview, MdCatalog } from "md-editor-v3";
import "md-editor-v3/lib/preview.css";
import { fetchArticleDetail, fetchArticleRecommend, articleView } from "~/apis/article";
import { Lightfall } from "@weave/components";

const article = ref<Article>({
  id: 0,
  categoryId: 0,
  title: "",
  cover: "",
  summary: "",
  content: "",
  viewCount: 0,
  createdAt: "",
  updatedAt: "",
});

const recommend = ref<{
  count: number;
  list: Omit<Article, "content">[];
}>({
  count: 10,
  list: [],
});

const reportArticleView = async () => {
  const id = Number(useRoute().params.id);
  await articleView({ id });
};

const initialize = async () => {
  const id = Number(useRoute().params.id);
  const count = recommend.value.count;
  const { data: initData, error } = await useAsyncData(async () => {
    const [recommendRes, detailRes] = await Promise.all([
      fetchArticleRecommend({ id, count }),
      fetchArticleDetail({ id }),
    ]);
    return { recommendRes, detailRes };
  });
  if (error.value) createError(error.value);
  const { recommendRes, detailRes } = initData.value || {};
  recommend.value.list = recommendRes?.data || [];
  article.value = Object.assign(article.value, detailRes?.data);
};

await initialize();
onNuxtReady(() => reportArticleView());
</script>
