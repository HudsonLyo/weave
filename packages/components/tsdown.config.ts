import { defineConfig } from "tsdown";
import Vue from "unplugin-vue/rolldown";

export default defineConfig({
  entry: ["./src/index.ts"],
  format: ["esm", "cjs"],
  dts: { vue: true },
  platform: "neutral",
  deps: { neverBundle: ["vue"] },
  plugins: [Vue({ isProduction: true })],
  clean: true,
  sourcemap: true,
  css: { inject: true, splitting: false },
  minify: true,
});
