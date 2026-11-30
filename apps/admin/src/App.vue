<template>
  <div id="app">
    <DefaultLayout v-if="useRoute().meta.layout" />
    <RouterView v-else />
  </div>
</template>

<script setup lang="ts">
import { useRoute } from "vue-router";
import DefaultLayout from "@/layouts/default/index.vue";
</script>
