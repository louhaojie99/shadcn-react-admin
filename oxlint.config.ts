import { defineConfig } from "oxlint"

export default defineConfig({
  plugins: ["typescript", "react"],
  categories: { correctness: "error" },
  ignorePatterns: ["dist/**", ".husky/_/**"],
})
