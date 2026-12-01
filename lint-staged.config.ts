import type { Configuration } from "lint-staged"

export default {
  "*.{js,jsx,ts,tsx,mjs,mts,cjs,cts}": ["oxlint --fix --deny-warnings", "oxfmt --write"],
  "*.{css,html,json,jsonc,md,mdx,yaml,yml}": "oxfmt --write --no-error-on-unmatched-pattern",
} satisfies Configuration
