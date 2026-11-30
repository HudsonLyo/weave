<template>
  <div id="default-layout">
    <ElContainer>
      <div class="w-full min-h-screen max-h-screen p-5 flex gap-5">
        <div class="relative h-full bg-white shrink-0 grow-0 rounded-lg">
          <ElMenu
            class="not-[el-menu--collapse]:w-[200px] h-full flex flex-col rounded-lg"
            :default-active="menu.default"
            :collapse="menu.collapse"
            router
          >
            <div class="flex flex-col justify-center items-center py-5 gap-2">
              <div class="w-[40px] h-[40px]">
                <img class="w-full h-full object-cover" src="/favicon.ico" alt="favicon" />
              </div>
              <span class="text-sm leading-none font-bold">WEAVE</span>
            </div>

            <div
              class="shrink-0 grow h-0 overflow-y-auto overflow-x-hidden border-y border-solid border-gray-200"
            >
              <ElMenuItem v-for="item in menu.list" :key="`menu-${item.name}`" :index="item.path">
                <el-icon><component :is="item.icon" /></el-icon>
                <template #title>{{ item.title }}</template>
              </ElMenuItem>
            </div>

            <div
              class="absolute top-[50%] right-0 -translate-y-[50%] translate-x-full bg-white py-2 rounded-r-lg flex items-center justify-center cursor-pointer"
              @click="menu.collapse = !menu.collapse"
            >
              <ElIcon>
                <ArrowRight v-if="menu.collapse" />
                <ArrowLeft v-else />
              </ElIcon>
            </div>

            <div class="flex flex-col justify-center items-center px-5 py-5">
              <ElButton
                class="w-full"
                type="danger"
                round
                :icon="SwitchButton"
                @click="handleQuit"
              />
            </div>
          </ElMenu>
        </div>

        <div class="shrink-0 grow w-0">
          <ElCard class="w-full h-full" style="border-radius: 0.5rem" body-class="h-full">
            <RouterView />
          </ElCard>
        </div>
      </div>
    </ElContainer>
  </div>
</template>
<script setup lang="ts">
import { ref, markRaw } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useAuth } from "@/hooks/useAuth";
import { ElContainer, ElMenu, ElMenuItem, ElIcon, ElButton, ElCard } from "element-plus";
import { Menu, Document, ArrowRight, ArrowLeft, SwitchButton } from "@element-plus/icons-vue";

const route = useRoute();
const router = useRouter();
const { clearToken } = useAuth();

const menu = ref({
  collapse: false,
  default: route.path,
  list: [
    { title: "分类", name: "category", icon: markRaw(Menu), path: "/category" },
    { title: "文章", name: "article", icon: markRaw(Document), path: "/article" },
  ],
});

const handleQuit = () => {
  clearToken();
  router.replace({ name: "login" });
};
</script>
