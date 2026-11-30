import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { ElLoading } from "element-plus";
import "element-plus/dist/index.css";

createApp(App).directive("loading", ElLoading.directive).use(router).mount("#app");
