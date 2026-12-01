import eslintJs from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginPrettier from "eslint-plugin-prettier";
import configPrettier from "eslint-config-prettier";
import pluginVue from "eslint-plugin-vue";
import pluginNuxt from "@nuxt/eslint-plugin";
import { createConfigForNuxt } from "@nuxt/eslint-config/flat";
import { defineConfig } from "eslint/config";

const commonIgnores = ["node_modules", "dist"];

export default defineConfig([
  /* 全局配置 */
  {
    ignores: commonIgnores,
    plugins: { pluginPrettier },
    extends: [eslintJs.configs.recommended, ...tseslint.configs.recommended, configPrettier],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parser: tseslint.parser,
    },
  },

  /* CJS 配置文件（如 ecosystem.config.cjs） */
  {
    files: ["**/*.cjs"],
    languageOptions: {
      sourceType: "commonjs",
      globals: { ...globals.node },
    },
  },

  /* Client 配置 */
  {
    ignores: [...commonIgnores, ".nuxt", ".output"],
    files: ["apps/client/**/*.{js,ts,vue}"],
    plugins: { pluginNuxt },
    extends: [...(await createConfigForNuxt())],
    rules: {
      "vue/multi-word-component-names": "off",
      "vue/html-self-closing": "off",
    },
    languageOptions: {
      globals: { ...globals.browser },
    },
  },

  /* Admin 配置 */
  {
    ignores: [...commonIgnores],
    files: ["apps/admin/**/*.{js,ts,vue}"],
    extends: pluginVue.configs["flat/recommended"],
    rules: {
      "vue/multi-word-component-names": "off",
      "vue/html-self-closing": "off",
      "vue/max-attributes-per-line": "off",
      "vue/singleline-html-element-content-newline": "off",
    },
    languageOptions: {
      globals: { ...globals.browser },
      parserOptions: { parser: tseslint.parser },
    },
  },

  /* Server 配置 */
  {
    ignores: [...commonIgnores],
    files: ["apps/server/**/*.{js,ts}"],
    languageOptions: {
      globals: { ...globals.node },
    },
  },
]);
