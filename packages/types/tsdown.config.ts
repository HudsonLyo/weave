import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["./src/index.ts"],
  format: ["esm"],
  dts: { emitDtsOnly: true },
  outDir: "dist",
  clean: true,
  platform: "neutral",
});
