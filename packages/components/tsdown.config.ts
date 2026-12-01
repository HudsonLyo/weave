import { defineConfig } from "tsdown";
import Vue from "unplugin-vue/rolldown";

export default defineConfig({
  entry: ["./src/index.ts"],
  format: ["esm"],
  dts: { vue: true },
  platform: "neutral",
  deps: { neverBundle: ["vue"] },
  plugins: [Vue({ isProduction: true })],
  clean: true,
  sourcemap: true,
  css: { inject: true },
  // 开启 unbundle 模式，每个文件都独立编译输出，tree shaking 交给应用构建工具。
  // 一个模块如果同时被 entry 和其他页面引用，
  // Rollup 会把它放进公共祖先 chunk，避免不同的 chunk 之间重复。
  // 不开启 unbundle 模式，整个 components 包就是“一个模块”，
  // 于是应用首页哪怕只用 1 个组件，剩下的组件也连带会全部打包进entry，
  // 从而导致应用首页的 bundle 大小增加。
  unbundle: true,
  // 不压缩，摇树交给应用构建
  minify: false,
});
