import { defineConfig } from "oxlint"

export default defineConfig({
  plugins: ["typescript", "react"],
  categories: { correctness: "error" },
  ignorePatterns: ["dist/**", ".husky/_/**"],
  overrides: [
    {
      files: ["src/**/*.{js,jsx,ts,tsx,mjs,mts,cjs,cts}"],
      jsPlugins: ["eslint-plugin-better-tailwindcss"],
      rules: {
        "better-tailwindcss/enforce-canonical-classes": [
          "error",
          {
            cwd: ".",
            entryPoint: "src/styles/index.css",
            rootFontSize: 16,
            collapse: false,
            selectors: {
              extends: [
                { kind: "attribute", name: "^overlayClassName$", match: [{ type: "strings" }] },
                { kind: "variable", name: "^[a-z]\\w*Class(?:Name|Names|es)?$" },
              ],
            },
          },
        ],
      },
    },
  ],
})
