<template>
  <div id="article" class="h-full flex flex-col gap-5">
    <div class="text-lg font-bold">文章管理</div>

    <ElForm inline :model="formData">
      <ElFormItem style="margin-bottom: 0" prop="title">
        <ElInput v-model="formData.title" placeholder="请输入文章标题" clearable />
      </ElFormItem>
      <ElFormItem style="margin-bottom: 0" prop="categoryId">
        <ElSelect
          v-model="formData.categoryId"
          placeholder="请选择分类"
          clearable
          style="width: 203px"
        >
          <ElOption
            v-for="item in options.category"
            :key="`option-category-${item.id}`"
            :label="item.name"
            :value="item.id"
          />
        </ElSelect>
      </ElFormItem>
      <ElFormItem style="margin-bottom: 0">
        <ElButton :loading="pageConfig.loading" type="primary" :icon="Search" @click="handleSearch">
          查询
        </ElButton>
      </ElFormItem>
      <ElFormItem style="margin-bottom: 0">
        <ElButton
          :loading="pageConfig.loading"
          type="default"
          :icon="Refresh"
          @click="handleRefresh"
        >
          刷新
        </ElButton>
      </ElFormItem>
      <ElFormItem style="margin-bottom: 0">
        <ElButton
          :loading="pageConfig.loading"
          type="success"
          :icon="Plus"
          @click="articleDialog?.dialogOpenByCreate"
        >
          新增
        </ElButton>
      </ElFormItem>
    </ElForm>

    <div class="shrink-0 grow h-0">
      <ElTable
        v-loading="pageConfig.loading"
        :data="tableData.data"
        stripe
        border
        :default-sort="{ prop: 'sortOrder', order: 'descending' }"
        height="100%"
      >
        <template v-for="item in tableData.columns" :key="`table-column-${item.prop}`">
          <ElTableColumn v-bind="item">
            <template v-if="item.prop === 'cover'" #default="scope">
              <img :src="scope.row.cover" style="width: 100px; height: 100px" />
            </template>
          </ElTableColumn>
        </template>

        <ElTableColumn label="操作">
          <template #default="scope">
            <ElButton type="primary" text @click="articleDialog?.dialogOpenByUpdate(scope.row.id)">
              编辑
            </ElButton>
            <ElButton
              type="danger"
              text
              @click="handleDelete(scope.row as Omit<Article, 'content'>)"
            >
              删除
            </ElButton>
          </template>
        </ElTableColumn>

        <template #empty>
          <ElEmpty description="暂无数据" />
        </template>
      </ElTable>
    </div>

    <div class="shrink-0 grow-0">
      <ElPagination
        v-model:page-size="tableData.pageSize"
        v-model:current-page="tableData.pageNum"
        background
        layout="->, prev, pager, next"
        :total="tableData.total"
      />
    </div>

    <ArticleDialog ref="article-dialog" @submit="initialize" />
  </div>
</template>
<script setup lang="ts">
import type { Article, Category } from "@weave/types";
import type { TableColumnCtx } from "element-plus";
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElSelect,
  ElOption,
  ElButton,
  ElTable,
  ElTableColumn,
  ElEmpty,
  ElPagination,
  ElMessageBox,
  ElMessage,
} from "element-plus";
import { Search, Plus, Refresh } from "@element-plus/icons-vue";
import { fetchArticlePage, deleteArticle } from "@/apis/article";
import { fetchCategoryList } from "@/apis/category";
import { onMounted, ref, useTemplateRef } from "vue";
import ArticleDialog from "./components/ArticleDialog.vue";

const articleDialog = useTemplateRef("article-dialog");

const pageConfig = ref({
  loading: false,
});

const formData = ref({
  title: "",
  categoryId: undefined,
});

const options = ref<{
  category: Category[];
}>({
  category: [],
});

const tableData = ref<{
  columns: Partial<TableColumnCtx<Omit<Article, "content">>>[];
  data: Omit<Article, "content">[];
  pageNum: number;
  pageSize: number;
  total: number;
}>({
  columns: [
    { prop: "id", label: "文章ID" },
    { prop: "categoryId", label: "分类ID" },
    { prop: "title", label: "标题" },
    { prop: "summary", label: "摘要", showOverflowTooltip: true },
    { prop: "viewCount", label: "浏览量" },
    { prop: "cover", label: "文章封面" },
    {
      prop: "createdAt",
      label: "创建时间",
      formatter: (row) => new Date(row.createdAt).toLocaleString(),
    },
    {
      prop: "updatedAt",
      label: "更新时间",
      formatter: (row) => new Date(row.updatedAt).toLocaleString(),
    },
  ],
  data: [],
  pageNum: 1,
  pageSize: 10,
  total: 0,
});

const getCategoryOptions = async () => {
  try {
    const { data } = await fetchCategoryList();
    options.value.category = data.data ?? [];
  } catch (error) {
    throw new Error("查询分类列表失败", { cause: error });
  }
};

const getArticlePage = async () => {
  try {
    const { data } = await fetchArticlePage({
      pageNum: tableData.value.pageNum,
      pageSize: tableData.value.pageSize,
      title: formData.value.title,
      categoryId: formData.value.categoryId,
    });
    tableData.value.data = data.data?.rows ?? [];
    tableData.value.total = data.data?.total ?? 0;
  } catch (error) {
    throw new Error("查询文章分页失败", { cause: error });
  }
};

const handleSearch = async () => {
  try {
    pageConfig.value.loading = true;
    tableData.value.pageNum = 1;
    await getArticlePage();
  } catch (error) {
    console.error(error);
    ElMessage.error("查询失败");
  } finally {
    pageConfig.value.loading = false;
  }
};

const handleRefresh = async () => {
  try {
    pageConfig.value.loading = true;
    await getArticlePage();
  } catch (error) {
    console.error(error);
    ElMessage.error("刷新失败");
  } finally {
    pageConfig.value.loading = false;
  }
};

const handleDelete = async (article: Omit<Article, "content">) => {
  const { id, title } = article;
  ElMessageBox.confirm(`确认删除文章 ${title} 吗？`, "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(async () => {
    try {
      pageConfig.value.loading = true;
      await deleteArticle({ id });
      await initialize();
      ElMessage.success("删除成功");
    } catch (error) {
      console.error(error);
      ElMessage.error("删除失败");
    } finally {
      pageConfig.value.loading = false;
    }
  });
};

const initialize = async () => {
  try {
    pageConfig.value.loading = true;
    await Promise.all([getCategoryOptions(), getArticlePage()]);
  } catch (error) {
    console.error(error);
    ElMessage.error("加载数据失败");
  } finally {
    pageConfig.value.loading = false;
  }
};

onMounted(() => {
  initialize();
});
</script>
