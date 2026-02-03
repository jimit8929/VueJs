import js from "@eslint/js";
import globals from "globals";
import pluginVue from "eslint-plugin-vue";
import vueParser from "vue-eslint-parser";
import { defineConfig } from "eslint/config";

export default defineConfig([
 
  js.configs.recommended,

 
  {
    files: ["**/*.{js,mjs,cjs}"],
    languageOptions: {
      globals: globals.browser,
    },
  },

  
  {
    files: ["**/*.vue"],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
      },
    },
    plugins: {
      vue: pluginVue,
    },
    rules: {
      // JS vs Vue conflict fix
      "no-unused-vars": "off",
      "vue/no-unused-vars": "error",

      
      "vue/require-v-for-key": "error",
      "vue/no-use-v-if-with-v-for": "error",

  
      "vue/no-mutating-props": "error",
      "vue/require-explicit-emits": "error",

     
      "vue/no-unused-components": "error",
      "vue/no-useless-v-bind": "warn",
      "vue/no-useless-template-attributes": "warn",
      "vue/valid-v-model":"error",

     
      "vue/v-on-event-hyphenation": ["error", "always"],
    },
  },

 
  pluginVue.configs["flat/recommended"],
]);
