import { defineConfig } from "oxfmt"

export default defineConfig({
  /** 语句末尾不添加分号，与项目现有代码风格保持一致。 */
  semi: false,
  /** JavaScript、TypeScript 及样式文件中的字符串统一使用双引号。 */
  singleQuote: false,
  /** JSX/TSX 属性中的字符串统一使用双引号。 */
  jsxSingleQuote: false,
  /** 多行结构尽可能保留尾随逗号，减少后续增删成员时的 diff。 */
  trailingComma: "all",
  /** 单参数箭头函数始终保留圆括号，便于后续添加类型或更多参数。 */
  arrowParens: "always",
  /** 对象字面量与解构的大括号内保留空格。 */
  bracketSpacing: true,
  /** 多行 JSX/HTML 标签的右尖括号单独换行，保持结构清晰。 */
  bracketSameLine: false,
  /** 允许同一行放置多个短属性，避免简单组件被过度展开。 */
  singleAttributePerLine: false,
  /** 仅在属性名确实需要时添加引号，减少对象字面量中的视觉噪音。 */
  quoteProps: "as-needed",
  /** 尊重对象原有的单行或多行布局，保留作者对可读性的主动安排。 */
  objectWrap: "preserve",
  /** 使用 2 个空格缩进，与 .editorconfig 保持一致。 */
  tabWidth: 2,
  /** 使用空格而非制表符缩进，与 .editorconfig 保持一致。 */
  useTabs: false,
  /** 超过 100 个字符时尝试换行，兼顾可读性与常见编辑器宽度。 */
  printWidth: 100,
  /** 统一使用 LF 换行符，避免跨平台协作产生无意义 diff。 */
  endOfLine: "lf",
  /** 确保文件末尾保留一个换行符。 */
  insertFinalNewline: true,
  /** 保留 Markdown 原有的段落换行，避免格式化改变文档语义。 */
  proseWrap: "preserve",
  /** 自动格式化 Markdown 代码块、CSS-in-JS 等嵌入式语言片段。 */
  embeddedLanguageFormatting: "auto",
  /** 使用 Oxfmt 的标准字段顺序整理 package.json，便于快速定位配置。 */
  sortPackageJson: true,
  /** 跳过构建产物、Husky 内部文件和由包管理器生成的锁文件。 */
  ignorePatterns: ["dist/**", ".husky/_/**", "pnpm-lock.yaml"],
})
