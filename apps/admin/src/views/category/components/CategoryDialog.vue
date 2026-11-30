<template>
  <ElDialog
    v-model="dialogConfig.visible"
    :title="TITLE[dialogConfig.type!]"
    append-to-body
    center
    width="30%"
    @open="handleOpen"
    @close="form?.resetFields()"
  >
    <ElForm ref="form" :model="formData" :rules="rules" label-position="top">
      <ElFormItem label="分类名称" prop="name">
        <ElInput v-model="formData.name" placeholder="请输入分类名称" />
      </ElFormItem>
      <ElFormItem label="排序" prop="sortOrder">
        <ElInputNumber v-model="formData.sortOrder" :min="1" style="width: 100%" />
      </ElFormItem>
    </ElForm>
    <template #footer>
      <ElButton type="primary" @click="handleSubmit">确定</ElButton>
      <ElButton type="default" @click="dialogConfig.visible = false">取消</ElButton>
    </template>
  </ElDialog>
</template>
<script setup lang="ts">
import type { CreateCategoryPayload, UpdateCategoryPayload } from "@weave/types";
import {
  ElDialog,
  ElForm,
  ElFormItem,
  ElInput,
  ElInputNumber,
  ElButton,
  ElMessage,
} from "element-plus";
import { fetchCategoryDetail, createCategory, updateCategory } from "@/apis/category";
import { ref, useTemplateRef } from "vue";

const emits = defineEmits(["submit"]);

const form = useTemplateRef("form");

const TITLE = {
  update: "编辑分类",
  create: "创建分类",
};

const SUBMIT_EVENT = {
  update: updateCategory,
  create: createCategory,
};

const dialogConfig = ref<{
  type: "update" | "create" | undefined;
  visible: boolean;
  loading: boolean;
}>({
  type: undefined,
  visible: false,
  loading: false,
});

const formData = ref<{
  id?: number;
  name: string;
  sortOrder: number;
}>({
  id: undefined,
  name: "",
  sortOrder: 1,
});

const rules = ref({
  name: [
    { required: true, message: "请输入分类名称", trigger: "blur" },
    { max: 30, message: "分类名称长度不能超过30个字符", trigger: "blur" },
  ],
  sortOrder: [{ required: true, message: "请输入排序", trigger: "blur" }],
});

const getCategoryDetail = async () => {
  try {
    const { data } = await fetchCategoryDetail({ id: formData.value.id! });
    formData.value.id = data.data!.id;
    formData.value.name = data.data!.name;
    formData.value.sortOrder = data.data!.sortOrder;
  } catch (error) {
    throw new Error("查询分类详情失败", { cause: error });
  } finally {
    dialogConfig.value.loading = false;
  }
};

const handleOpen = async () => {
  const { type } = dialogConfig.value;
  if (!type) return;
  dialogConfig.value.loading = true;

  const extraTasks: Record<"update" | "create", (() => Promise<void>) | undefined> = {
    update: getCategoryDetail,
    create: undefined,
  };

  try {
    const extra = extraTasks[type];
    await Promise.all([extra?.()]);
  } catch (error) {
    console.error(error);
  } finally {
    dialogConfig.value.loading = false;
  }
};

const handleSubmit = async () => {
  try {
    await form.value?.validate();
    dialogConfig.value.loading = true;
    const payload = formData.value as CreateCategoryPayload & UpdateCategoryPayload;
    await SUBMIT_EVENT[dialogConfig.value.type!](payload);
    ElMessage.success("提交成功");
    emits("submit");
    dialogConfig.value.visible = false;
  } catch (error) {
    console.error(error);
    ElMessage.error("提交失败");
  } finally {
    dialogConfig.value.loading = false;
  }
};

const dialogOpenByCreate = () => {
  dialogConfig.value.type = "create";
  dialogConfig.value.visible = true;
};

const dialogOpenByUpdate = (id: number) => {
  dialogConfig.value.type = "update";
  formData.value.id = id;
  dialogConfig.value.visible = true;
};

defineExpose({ dialogOpenByCreate, dialogOpenByUpdate });
</script>
