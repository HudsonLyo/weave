<template>
  <div id="category" class="relative">
    <div class="absolute inset-0 z-[-1]">
      <GhostFibers
        :scale="1"
        line-color="#5b5b5b"
        glow-color="#0a0a0a"
        :speed="0.3"
        :wave-amplitude="0.2"
        :rotation="0"
        :rotation-speed="0"
        :brightness="0.1"
        :fps="24"
      />
    </div>

    <section
      class="relative h-[350px] bg-[url('https://images.pexels.com/photos/50625/pexels-photo-50625.jpeg?h=480&w=720')] bg-blend-darken bg-[var(--mask)]/40 bg-no-repeat bg-cover bg-center"
    >
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div class="lg:text-8xl text-6xl font-bold text-[var(--title)] mb-5">CATEGORY</div>
        <div class="lg:text-lg text-base text-[var(--title)]">「活着是过程，遗忘是结束」</div>
      </div>
    </section>

    <div class="max-w-[1400px] mx-auto p-10">
      <div class="flex gap-6">
        <div class="flex-1">
          <div
            class="rounded-full overflow-hidden px-5 py-3 bg-[var(--surface)]/10 text-[var(--content)] flex items-center gap-2 mb-6"
          >
            <div class="w-[18px] h-[18px]">
              <NuxtImg class="w-full h-full object-cover" src="/icons/search.svg" />
            </div>
            <input
              v-model="category.keyword"
              type="text"
              placeholder="Search for some articles"
              class="w-full outline-none border-none"
              @keyup.enter="handleSearch"
            />
          </div>

          <div class="flex flex-wrap gap-3 mb-5">
            <div
              v-for="(item, index) in category.list"
              :key="`category-${item.id}`"
              :class="{ active: category.active === index }"
              class="bg-[var(--surface)]/10 text-base text-[var(--content)] px-4 py-1 rounded-lg cursor-pointer transition-all"
              @click="handleToggleCategory(index)"
            >
              {{ item.name }}
            </div>
          </div>

          <div class="flex flex-col gap-1.5 min-h-[calc(100vh-350px)]">
            <template v-if="article.list.length">
              <NuxtLink
                v-for="item in article.list"
                :key="`article-${item.id}`"
                :to="`/article/${item.id}`"
              >
                <div
                  class="flex gap-3 py-2 border-b border-[var(--division)] h-[170px] cursor-pointer group/article hover:translate-x-[5px] transition-transform"
                >
                  <div
                    class="sm:block hidden w-[250px] h-full shrink-0 rounded-sm overflow-hidden relative"
                  >
                    <div
                      class="absolute inset-0 opacity-0 transition-opacity group-hover/article:opacity-100 bg-[var(--mask)]/60 flex items-center justify-center"
                    >
                      <div class="w-[45px] h-[45px]">
                        <NuxtImg class="w-full h-full object-cover" src="/icons/right.svg" />
                      </div>
                    </div>
                    <NuxtImg
                      loading="lazy"
                      class="w-full h-full object-cover transition-transform"
                      :src="item.cover"
                    />
                  </div>

                  <div class="flex flex-col justify-between">
                    <div
                      class="text-[var(--title)] text-xl font-bold group-hover/article:underline"
                    >
                      {{ item.title }}
                    </div>
                    <div
                      class="text-[var(--content)] text-base line-clamp-3 wrap-anywhere min-h-[70px] max-h-[70px] group-hover/article:underline"
                    >
                      {{ item.summary }}
                    </div>
                    <div class="text-[var(--tip)] text-sm flex items-center gap-10">
                      <div class="flex items-center gap-2">
                        <span>Posted On :</span>
                        <span>{{ new Date(item.createdAt).toLocaleDateString() }}</span>
                      </div>

                      <div class="flex items-center gap-2">
                        <span>View Count :</span>
                        <span>{{ item.viewCount }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </NuxtLink>
            </template>

            <div v-else class="grow shrink-0 flex flex-col justify-center items-center text-center">
              <div class="text-[var(--title)] text-4xl">Not Articles Found</div>
              <div class="text-[var(--content)] text-md">
                The blogger is too lazy to write an article yet—please stay tuned!
              </div>
            </div>
          </div>

          <div
            v-if="article.list.length && article.total > article.pageSize"
            class="flex justify-center gap-5"
          >
            <div
              v-if="article.pageNum > 1"
              class="font-bold cursor-pointer border border-solid border-[var(--border)] uppercase px-4 py-2 text-[var(--title)] tracking-widest transition-all hover:bg-[var(--surface)] hover:text-[var(--title-reversal)] hover:-translate-x-[5px]"
            >
              ← newer posts
            </div>
            <div
              v-if="article.pageNum < Math.ceil(article.total / article.pageSize)"
              class="font-bold cursor-pointer border border-solid border-[var(--border)] uppercase px-4 py-2 text-[var(--title)] tracking-widest transition-all hover:bg-[var(--surface)] hover:text-[var(--title-reversal)] hover:translate-x-[5px]"
            >
              older posts →
            </div>
          </div>
        </div>

        <div class="grow-0 shrink-0 lg:block hidden w-[250px]">
          <div class="rounded-lg overflow-hidden mb-5">
            <div class="h-[100px] bg-[url('/images/code.webp')] bg-cover bg-center bg-no-repeat" />
            <div class="bg-[var(--surface)]">
              <div class="flex flex-col items-center -translate-y-[50px]">
                <div
                  class="w-[100px] h-[100px] rounded-full overflow-hidden border border-[var(--border)]"
                >
                  <NuxtImg
                    loading="lazy"
                    class="w-full h-full object-cover"
                    src="/images/avatar.webp"
                  />
                </div>
                <div class="text-[var(--title-reversal)] text-xl font-bold">Hudson Lyo</div>
                <div class="text-[var(--content-reversal)] text-sm text-center">
                  <div>A Dream-Chasing Lazy Fish</div>
                  <div>Frontend Developer</div>
                </div>
              </div>
            </div>
          </div>

          <div v-if="latest.list.length" class="bg-[var(--surface)] rounded-lg p-2">
            <div
              class="font-bold border-b border-[var(--division)] py-2 mb-2 text-[var(--title-reversal)]"
            >
              LATEST
            </div>
            <div
              class="latest overscroll-contain flex flex-col gap-2 min-h-[300px] max-h-[300px] overflow-auto"
            >
              <template v-for="(item, index) in latest.list" :key="`latest-${item.id}`">
                <NuxtLink :to="`/article/${item.id}`">
                  <div
                    class="cursor-pointer truncate hover:bg-[var(--mask)]/10 p-2 rounded-lg text-[var(--content-reversal)"
                  >
                    {{ index + 1 }}. {{ item.title }}
                  </div>
                </NuxtLink>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { GhostFibers } from "@weave/components";
import { fetchCategoryList } from "~/apis/category";
import { fetchArticleLatest, fetchArticlePage } from "~/apis/article";
import type { Category, Article } from "@weave/types";

const category = ref<{
  active: number;
  list: Category[];
  keyword: string;
}>({
  active: 0,
  list: [],
  keyword: "",
});

const article = ref<{
  pageNum: number;
  pageSize: number;
  total: number;
  list: Omit<Article, "content">[];
}>({
  pageNum: 1,
  pageSize: 10,
  total: 0,
  list: [],
});

const latest = ref<{
  count: number;
  list: Omit<Article, "content">[];
}>({
  count: 10,
  list: [],
});

const getArticlePage = async () => {
  const { pageNum, pageSize } = article.value;
  const categoryId = category.value.list[category.value.active]!.id;
  const title = category.value.keyword;
  const params = { pageNum, pageSize, categoryId, title };
  try {
    const { data } = await fetchArticlePage(params);
    article.value.list = data?.rows || [];
    article.value.total = data?.total || 0;
  } catch (error) {
    console.error(error);
  }
};

const handleToggleCategory = (index: number) => {
  category.value.active = index;
  article.value.pageNum = 1;
  getArticlePage();
};

const handleSearch = () => {
  article.value.pageNum = 1;
  getArticlePage();
};

const initialize = async () => {
  const { pageNum, pageSize } = article.value;
  const title = category.value.keyword;
  const { data: initData, error } = await useAsyncData(async () => {
    const categoryRes = await fetchCategoryList();
    const categoryId = categoryRes.data?.[category.value.active]?.id;
    const [pageRes, latestRes] = await Promise.all([
      fetchArticlePage({ pageNum, pageSize, categoryId, title }),
      fetchArticleLatest({ count: latest.value.count }),
    ]);
    return { categoryRes, pageRes, latestRes };
  });
  if (error.value) createError(error.value);
  const { categoryRes, pageRes, latestRes } = initData.value || {};
  category.value.list = categoryRes?.data || [];
  article.value.list = pageRes?.data?.rows || [];
  article.value.total = pageRes?.data?.total || 0;
  latest.value.list = latestRes?.data || [];
};

await initialize();
</script>

<style scoped>
.active {
  color: #000;
  background-color: #fff;
}
</style>
