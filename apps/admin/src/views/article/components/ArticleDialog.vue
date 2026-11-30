<template>
  <ElDialog
    v-model="dialogConfig.visible"
    :title="TITLE[dialogConfig.type!]"
    top="10vh"
    width="1200px"
    append-to-body
    destroy-on-close
    center
    @open="handleOpen"
    @close="form?.resetFields()"
  >
    <ElForm ref="form" :model="formData" :rules="rules" label-position="top">
      <ElTabs default-value="article-info">
        <ElTabPane label="文章信息" name="article-info">
          <ElFormItem label="文章标题" prop="title">
            <ElInput v-model="formData.title" placeholder="请输入文章标题" clearable />
          </ElFormItem>
          <ElFormItem label="文章封面" prop="cover">
            <ElInput v-model="formData.cover" placeholder="请输入文章封面" clearable />
          </ElFormItem>
          <ElFormItem label="文章分类" prop="categoryId">
            <ElSelect
              v-model="formData.categoryId"
              placeholder="请选择分类"
              clearable
              style="width: 100%"
            >
              <ElOption
                v-for="item in options.category"
                :key="`option-category-${item.id}`"
                :label="item.name"
                :value="item.id"
              />
            </ElSelect>
          </ElFormItem>
          <ElFormItem label="文章摘要" prop="summary">
            <ElInput
              v-model="formData.summary"
              type="textarea"
              :rows="5"
              placeholder="请输入文章摘要"
              resize="none"
            />
          </ElFormItem>
        </ElTabPane>
        <ElTabPane label="文章详情" name="article-content">
          <ElFormItem label="文章内容" prop="content">
            <MdEditor v-model="formData.content" />
          </ElFormItem>
        </ElTabPane>
      </ElTabs>
    </ElForm>

    <template #footer>
      <ElButton type="primary" @click="handleSubmit">确定</ElButton>
      <ElButton type="default" @click="dialogConfig.visible = false">取消</ElButton>
    </template>
  </ElDialog>
</template>
<script setup lang="ts">
import type { Category, CreateArticlePayload, UpdateArticlePayload } from "@weave/types";
import {
  ElDialog,
  ElForm,
  ElFormItem,
  ElInput,
  ElSelect,
  ElOption,
  ElButton,
  ElMessage,
  ElTabs,
  ElTabPane,
} from "element-plus";
import { MdEditor } from "md-editor-v3";
import "md-editor-v3/lib/style.css";
import { fetchCategoryList } from "@/apis/category";
import { fetchArticleDetail, createArticle, updateArticle } from "@/apis/article";
import { ref, useTemplateRef } from "vue";

const emits = defineEmits(["submit"]);

const form = useTemplateRef("form");

const TITLE = {
  update: "编辑文章",
  create: "创建文章",
};

const SUBMIT_EVENT = {
  update: updateArticle,
  create: createArticle,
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
  categoryId?: number;
  title: string;
  summary: string;
  content: string;
  cover: string;
}>({
  id: undefined,
  categoryId: undefined,
  title: "",
  summary: "",
  content: "",
  cover: "",
});

const options = ref<{
  category: Category[];
}>({
  category: [],
});

const rules = ref({
  categoryId: [{ required: true, message: "请选择分类", trigger: "blur" }],
  title: [
    { required: true, message: "请输入文章标题", trigger: "blur" },
    { max: 30, message: "文章标题长度不能超过30个字符", trigger: "blur" },
  ],
  cover: [{ required: true, message: "请输入文章封面", trigger: "blur" }],
  summary: [
    { required: true, message: "请输入文章摘要", trigger: "blur" },
    { max: 200, message: "文章摘要长度不能超过200个字符", trigger: "blur" },
  ],
  content: [{ required: true, message: "请输入文章内容", trigger: "change" }],
});

const getCategoryOptions = async () => {
  try {
    const { data } = await fetchCategoryList();
    options.value.category = data.data ?? [];
  } catch (error) {
    throw new Error("查询分类列表失败", { cause: error });
  }
};

const getArticleDetail = async () => {
  try {
    const { data } = await fetchArticleDetail({ id: formData.value.id! });
    formData.value.id = data.data!.id;
    formData.value.categoryId = data.data!.categoryId;
    formData.value.title = data.data!.title;
    formData.value.cover = data.data!.cover;
    formData.value.summary = data.data!.summary;
    formData.value.content = data.data!.content;
  } catch (error) {
    throw new Error("查询文章详情失败", { cause: error });
  } finally {
    dialogConfig.value.loading = false;
  }
};

const handleOpen = async () => {
  try {
    const { type } = dialogConfig.value;
    dialogConfig.value.loading = true;
    const extraTasks = { update: getArticleDetail, create: undefined };
    const extra = extraTasks[type!];
    await Promise.all([getCategoryOptions(), extra?.()]);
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
    const payload = formData.value as CreateArticlePayload & UpdateArticlePayload;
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
