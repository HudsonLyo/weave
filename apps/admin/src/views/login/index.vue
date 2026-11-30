<template>
  <div id="login">
    <div class="h-screen flex items-center justify-center">
      <div class="bg-white px-10 py-8 rounded-md w-[450px]">
        <div class="flex flex-col justify-center items-center gap-2">
          <div class="w-[40px] h-[40px]">
            <img class="w-full h-full object-cover" src="/favicon.ico" alt="favicon" />
          </div>
          <span class="text-sm leading-none font-bold">WEAVE</span>
        </div>

        <ElForm ref="form" :model="formData" :rules="rules" label-position="top">
          <ElFormItem label="用户名" prop="username">
            <ElInput v-model="formData.username" placeholder="请输入用户名" />
          </ElFormItem>
          <ElFormItem label="密码" prop="password">
            <ElInput v-model="formData.password" placeholder="请输入密码" type="password" />
          </ElFormItem>
        </ElForm>

        <div class="w-full mt-8">
          <ElButton
            type="primary"
            round
            style="width: 100%"
            :loading="pageConfig.loading"
            @click="handleSubmit"
          >
            登录
          </ElButton>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { useRouter } from "vue-router";
import { ref, useTemplateRef } from "vue";
import { ElButton, ElForm, ElFormItem, ElInput, ElMessage } from "element-plus";
import { useAuth } from "@/hooks/useAuth";

const router = useRouter();

const { setToken } = useAuth();

const form = useTemplateRef("form");

const pageConfig = ref({
  loading: false,
});

const formData = ref({
  username: "",
  password: "",
});

const rules = ref({
  username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
  password: [
    { required: true, message: "请输入密码", trigger: "blur" },
    { min: 6, message: "密码长度不能小于6位", trigger: "blur" },
  ],
});

const handleSubmit = async () => {
  try {
    await form.value?.validate();
    pageConfig.value.loading = true;
    await setToken(formData.value);
    ElMessage.success("登录成功");
    router.push({ name: "article" });
  } catch (error) {
    console.error(error);
    ElMessage.error("登录失败");
  } finally {
    pageConfig.value.loading = false;
  }
};
</script>
