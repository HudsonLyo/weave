<template>
  <div id="category" class="h-full flex flex-col gap-5">
    <div class="text-lg font-bold">分类管理</div>

    <ElForm inline :model="formData">
      <ElFormItem style="margin-bottom: 0" prop="name">
        <ElInput v-model="formData.name" placeholder="请输入分类名称" />
      </ElFormItem>
      <ElFormItem style="margin-bottom: 0">
        <ElButton :loading="pageConfig.loading" type="primary" :icon="Search" @click="handleSearch">
          查询
        </ElButton>
      </ElFormItem>
      <ElFormItem style="margin-bottom: 0">
        <ElButton
          :loading="pageConfig.loading"
          type="primary"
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
          @click="categoryDialog?.dialogOpenByCreate"
        >
          新增
        </ElButton>
      </ElFormItem>
    </ElForm>

    <div class="shrink-0 grow h-0">
      <ElTable v-loading="pageConfig.loading" :data="tableData.data" stripe border height="100%">
        <template v-for="item in tableData.columns" :key="`table-column-${item.prop}`">
          <ElTableColumn v-bind="item" />
        </template>

        <ElTableColumn label="操作">
          <template #default="scope">
            <ElButton type="primary" text @click="categoryDialog?.dialogOpenByUpdate(scope.row.id)">
              编辑
            </ElButton>
            <ElButton type="danger" text @click="handleDelete(scope.row as Category)">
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

    <CategoryDialog ref="category-dialog" @submit="initialize" />
  </div>
</template>
<script setup lang="ts">
import type { Category } from "@weave/types";
import type { TableColumnCtx } from "element-plus";
import {
  ElForm,
  ElFormItem,
  ElInput,
  ElButton,
  ElTable,
  ElTableColumn,
  ElEmpty,
  ElPagination,
  ElMessageBox,
  ElMessage,
} from "element-plus";
import { Search, Plus, Refresh } from "@element-plus/icons-vue";
import CategoryDialog from "./components/CategoryDialog.vue";
import { deleteCategory, fetchCategoryPage } from "@/apis/category";
import { onMounted, ref, useTemplateRef } from "vue";

const categoryDialog = useTemplateRef("category-dialog");

const pageConfig = ref({
  loading: false,
});

const formData = ref({
  name: "",
});

const tableData = ref<{
  columns: Partial<TableColumnCtx<Category>>[];
  data: Category[];
  pageNum: number;
  pageSize: number;
  total: number;
}>({
  columns: [
    { prop: "id", label: "分类ID" },
    { prop: "name", label: "分类名称" },
    { prop: "sortOrder", label: "排序" },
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

const getCategoryPage = async () => {
  try {
    const { name } = formData.value;
    const { pageNum, pageSize } = tableData.value;
    const { data } = await fetchCategoryPage({ name, pageNum, pageSize });
    tableData.value.data = data.data?.rows ?? [];
    tableData.value.total = data.data?.total ?? 0;
  } catch (error) {
    throw new Error("查询分类分页失败", { cause: error });
  }
};

const handleSearch = async () => {
  try {
    pageConfig.value.loading = true;
    tableData.value.pageNum = 1;
    await getCategoryPage();
  } catch (error) {
    console.error(error);
  } finally {
    pageConfig.value.loading = false;
  }
};

const handleRefresh = async () => {
  try {
    pageConfig.value.loading = true;
    await getCategoryPage();
  } catch (error) {
    console.error(error);
  } finally {
    pageConfig.value.loading = false;
  }
};

const handleDelete = async (category: Category) => {
  const { id, name } = category;
  ElMessageBox.confirm(`确认删除分类 ${name} 吗？`, "提示", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(async () => {
    try {
      pageConfig.value.loading = true;
      await deleteCategory({ id });
      await initialize();
      ElMessage.success("删除成功");
    } catch (error) {
      ElMessage.error("删除失败");
      console.error(error);
    } finally {
      pageConfig.value.loading = false;
    }
  });
};

const initialize = async () => {
  try {
    pageConfig.value.loading = true;
    await Promise.all([getCategoryPage()]);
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
