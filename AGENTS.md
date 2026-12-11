# 项目开发规范

管理后台和 Web 产品的开发提示词见 [开发指南](docs/development.md)。

## 工作约定

- 使用 pnpm 管理依赖和运行脚本，版本以 `package.json` 的 `packageManager` 为准。代码格式以 `oxfmt.config.ts` 为准。
- 只有用户主动要求新增或修改项目规范时，才编辑 `AGENTS.md`，改动范围以用户要求为准。
- 默认不自动提交代码。收到【生成commit】时，只输出符合 Commitlint Angular 规范的中文文本，格式为 `<type>(<scope>): <subject>`，不执行 Git 命令。
- 新增需要配置的前端环境变量时，在 `.env.example` 中提供示例值。Vite 的 `VITE_` 变量会暴露给浏览器，只能存放公开配置。

## TypeScript

- `src/` 下跨模块导入使用 `@/`，同一模块内使用相对路径。仅导入类型时使用 `import type`，从同一个模块同时导入运行时值和类型时可以使用具名导入中的 `type` 修饰符。
- 优先使用准确的类型和泛型约束。对于结构未知的外部数据，使用 `unknown` 并在访问属性前缩小类型，避免用 `any` 或强制类型断言绕过类型检查。
- 基于可继承的对象类型新增或重定义属性时，优先使用 `interface extends`。可用 `Pick` 选取需继承的属性，或用 `Omit` 排除需重定义的属性。直接复用已有类型或描述联合类型时，使用 `type`。
- 真实存在跨模块复用的泛型工具集中放在 `src/types/index.ts`。优先使用 TypeScript 内置工具类型，提取前先确认能减少实际调用处的重复。
- 禁止在三目表达式（`条件 ? 值1 : 值2`）的条件或分支中嵌套另一个三目表达式。多分支逻辑使用 `if / else`、提前返回或 `switch` 表达。

## 目录与复用

### 模块边界

- 页面放在 `src/pages/<页面名>/`。仅供当前页面使用的子组件放在该页面的 `components/` 下。业务组件需要跨页面复用时，再提取到 `src/components/`。
- 页面和组件使用 PascalCase 命名，独立目录中的组件以 `index.tsx` 为入口，模块内部的简单子组件可以使用同名 `.tsx` 文件。
- 共用页面外壳、页头和导航放在 `src/layouts/`。布局专用的子组件放在对应布局的 `components/` 下，辅助函数放在该布局的 `helper.ts` 或 `helpers/` 中。
- `src/components/ui/` 存放与业务无关的基础组件。基础组件通过 Props 接收数据和回调，不直接导入页面模块或调用业务接口。页面、布局和业务组件优先复用已有组件。新增基础组件的公共导出时同步更新 `src/components/ui/index.ts`，基础组件之间通过相对路径导入具体模块，避免经公共入口形成循环依赖。
- 仅供当前页面或业务模块使用的纯计算、校验、数据转换和错误映射放在对应模块的 `helper.ts` 或 `helpers/` 中；业务专用 Hook 放在对应模块的 `hooks/` 下。
- 模块内部辅助函数使用通用名称时，文件命名为 `helper.ts`，目录命名为 `helpers/`。目录内的文件按职责命名。
- 跨页面复用且不依赖具体业务的 React Hook 放在 `src/hooks/`，按 `useXxx` 命名。
- 跨模块复用的常量、类型和高阶组件分别放在 `src/constants/`、`src/types/` 和 `src/hocs/`，模块专用的定义保留在对应模块内。接口类型遵循服务层规范。
- 业务模块内不设置 `stores/`。确需使用全局状态仓库时，统一放在 `src/stores/` 下并按业务域拆分；组件或页面的局部状态仍由组件、表单或业务 Hook 管理。
- 不得仅为了缩短页面文件而将业务逻辑移动到全局 `src/utils/`、`src/hooks/` 或 `src/stores/`，是否提升到全局目录以实际复用范围为准。
- 图片、SVG 图标、字体和视频分别放在 `src/assets/images/`、`src/assets/icons/`、`src/assets/fonts/` 和 `src/assets/videos/`。仅供单个业务模块使用且无需跨模块复用的资源，可以就近放在该模块的 `assets/` 下。
- 优先复用现有组件和工具。适用时直接使用 React、浏览器 API、ahooks 或 `lodash-es` 的已有能力。根据实际复用范围决定是否抽取公共模块。

### 路由与页面参考

- 路由在 `src/router/index.ts` 集中注册。页面需要路由级加载、提交或重定向时，在 `src/router/routes/` 下按路由建立模块，并在对应模块中定义 `loader` 或 `action`，可参考 [登录路由](src/router/routes/login.ts)。
- 路由级表单提交优先复用 React Router 的 `Form` 和 `action`，局部提交可用 `useFetcher`。提交中状态从相应的导航或提交状态读取。将可预期的校验或业务错误返回给页面处理，未处理的路由错误交由路由错误边界。
- 筛选、分页等条件需要支持分享链接或刷新恢复时，将已提交的条件保存在 URL 查询参数中，并在读取时解析和校验。

「组件预览」展示基础控件和交互状态，「任务列表」展示筛选、分页、表格及编辑流程。对应源码见 [前端资产页](src/pages/FrontendAssets/index.tsx) 和 [任务列表页](src/pages/Example/index.tsx)。

## React 组件

### 导入与声明

- React API 使用具名导入。禁止使用 `import * as React from "react"` 或通过默认导入调用 `React.xxx`。
- 自定义 React 组件使用 `const` 箭头函数定义并具名导出，禁止默认导出。需要 React 错误边界生命周期时，优先复用现有 `ErrorBoundary`，其内部实现在必要时可以使用类组件。
- 普通有 Props 的组件使用 `export const Xxx: FC<XxxProps> = (props) => { ... }`。泛型组件使用泛型箭头函数，在 `props` 参数上标注 Props 类型，以保留调用方的类型推断。无 Props 的组件使用空参数列表 `()`。
- 导入区、Props 类型声明、组件定义及其他独立代码块之间保留一个空行。

### Props 与透传

- 使用 `export type XxxProps` 或 `export interface XxxProps` 单独定义组件的 Props 类型，声明方式遵循类型规范。自定义属性逐项添加简洁的中文 JSDoc，包括嵌套对象的属性和数组中对象项的属性。
- 自定义回调在 Props 类型中明确声明参数和返回类型。透传的原生元素或第三方组件属性（含回调）沿用其类型定义。
- 有 Props 的组件接收完整的 `props` 对象。在函数体开头解构所用属性，按需设置别名和默认值，后续直接使用解构得到的变量。禁止在参数列表中解构。
- 解构后需要透传剩余属性时，统一命名为 `restProps`，并展开到对应元素或子组件。仅整体透传时，直接使用 `{...props}`。
- 自定义可控组件统一使用 `value` / `defaultValue` / `onValueChange`，或沿用原生元素、Radix 的约定。值回调仅传组件承诺的值类型。新增 Props 前先确认现有组合方式、原生属性或 Tailwind 工具类能否表达所需行为。

组件声明、回调签名和属性透传可参考 [AsyncButton](src/components/AsyncButton/index.tsx)。

### 状态与渲染

- 将 props 及其包含的对象和数组视为只读。能从当前 props 或 state 推导出的值在渲染时计算，避免重复保存为 state。
- 渲染过程保持纯净，用户操作触发的副作用放在事件处理函数中，组件与外部系统的同步放在 Effect 中。
- 在 Effect 中注册监听器、建立订阅或启动定时器时，在同一个 Effect 返回的清理函数中移除监听器、取消订阅或清除定时器。
- 列表项可能插入、删除或重排时，使用同级唯一且稳定的标识作为 `key`，例如数据项的 `id`。禁止在这些列表中使用数组下标作为 `key`。

### 表单与异步交互

- 复杂表单优先使用现有的 `react-hook-form` 和 `src/components/ui/Form` 相关组件管理字段、校验及错误状态，避免同时维护两份表单值。
- 异步提交期间显示加载状态，避免重复提交，并在成功或失败后恢复交互状态。按钮可复用 `Button` 的 `loading` 或 `AsyncButton`，需要全局反馈时复用 `showMessage` 或 `showNotification`。
- 涉及搜索、分页等连续请求时，按需取消过期请求或忽略过期响应，防止旧数据覆盖最新结果。

### 文件大小与拆分

- **每个新建的页面或组件文件最多 350 行**，拆出的子组件文件也单独计数。行数包括导入、类型、注释和空行。禁止通过压缩代码或删除空行规避上限。
- 对已有超过 350 行的文件做局部修复时，可以保留现有结构。向这类文件新增独立功能时，将功能放入单独模块。重构时按职责拆分。
- 简单派生表达式可就地编写。复杂或重复的纯计算、数据转换提取为函数。多个组件需要复用的状态管理逻辑或副作用封装为自定义 Hook（`useXxx`）。承担独立渲染职责的界面区块拆为子组件。

## 样式、布局与可访问性

### Tailwind CSS 与主题

- 页面和组件统一使用 Tailwind CSS 工具类，禁止为页面或组件单独编写 CSS 样式规则。主题变量集中在 `src/styles/theme.css`，全局基础样式集中在 `src/styles/base.css`。颜色优先复用 `bg-background`、`text-foreground`、`border-border` 等语义类。状态可通过文字或图标辅助表达。组件配色和表格边框可在账号菜单的「主题配置」中预览。
- 优先使用 Tailwind CSS v4 的规范类名。默认间距刻度为 `0.25rem`，以 16px 根字号计算，例如将 `gap-[13px]` 写成 `gap-3.25`、`w-[200px]` 写成 `w-50`、`-right-[22px]` 写成 `-right-5.5`。无法等价转换为规范类名时保留所需的任意值。以 Oxlint 的 `better-tailwindcss/enforce-canonical-classes` 规则为准。

### 布局与断点

- 以 1920 × 1080 设计稿为视觉参考，按浏览器可用空间布局，避免固定尺寸画布、全局比例缩放或根据屏幕宽度动态修改根字号。
- 先用无前缀工具类写出窄视口也能使用的基础布局，再用 `sm:` 至 `2xl:` 按可用空间逐步增强，例如 `grid grid-cols-1 lg:grid-cols-2`。这些前缀从对应的 CSS 视口宽度起向上生效，根据内容需要调整布局的位置选择断点。
- 可复用组件需要随父容器宽度切换布局时，在容器上使用 `@container`，在子元素上使用 `@md:` 等容器查询前缀。多个页面确实需要共用新的视口断点时，在 `src/styles/theme.css` 的 `@theme` 中定义 `--breakpoint-*`，单位沿用默认断点的 `rem`。
- 使用 Flex、Grid、`w-full`、`min-w-0` 和 `max-w-*` 约束内容。宽屏按内容需要增加列数或扩展工作区，表单和长文本保留合适的最大宽度。窄视口允许内容换行，宽表格按需在自身容器内使用 `overflow-x-auto`。
- 间距和字号优先使用 `gap-*`、`p-*`、`text-*` 等现有刻度。仅在确实需要连续变化时使用带上下限的 `clamp()`，字号的上下限使用 `rem`。高度依赖视口的布局保留纵向滚动空间，确保短视口中弹窗、表单和主要操作仍可访问。

### 图片与图标

- 图标优先复用现有 SVG 或图标组件。固定显示尺寸的位图可通过 `srcSet` 提供 `1x`、`2x` 资源。宽度随布局变化的位图可在 `srcSet` 使用宽度描述符，并用 `sizes` 描述各布局下的实际显示宽度，由浏览器结合设备像素比（DPR）选择资源。
- 使用 `aspect-*` 或图片的 `width`、`height` 属性预留显示比例，按用途选择 `object-contain` 或 `object-cover`。横幅、背景图等会裁切的素材需检查主要内容在窄、宽视口下是否可见。

### 可访问性

- 导航使用链接，操作使用按钮。为仅含图标的操作提供可访问名称，为输入控件关联标签和错误说明，并保留可见的键盘焦点样式。
- 浮层优先复用现有的 `Modal`、`Drawer`、`Popover` 等组件。调整触发或关闭行为后，检查键盘操作、适用的 Escape 关闭行为和关闭后的焦点去向。

## 服务层（`src/services`）

- 服务层仅负责接口类型定义和 HTTP 请求封装，每个服务文件只保留对应接口所需的内容，禁止编写业务逻辑。现有的 `src/services/auth.ts` 是本地登录演示，新增后端接口时参照下方示例。
- 接口函数统一使用 `@/utils/request` 导出的 `request`。函数参数以接口所需的 `params` 或 `data` 为主，确需支持取消请求时可额外显式接收 `AbortSignal`，禁止向调用方透传完整的请求配置。
- 请求参数、请求体和响应数据类型集中在 `src/services/types.ts` 中定义并具名导出。每个类型及其每个属性都添加简洁的中文 JSDoc。
- 其他服务文件统一使用 `import type * as ApiTypes from "./types"` 导入接口类型，通过 `ApiTypes.Xxx` 引用。禁止重复定义接口类型或声明 TypeScript `namespace`。
- 服务文件内所有函数使用 `const` 箭头函数。接口函数必须具名导出，添加简洁的中文 JSDoc 说明用途，并显式标注准确的返回类型。
- HTTP 非成功响应由请求层抛出 `RequestError`，保留 `status` 和 `data`。调用方按实际错误类型区分 HTTP 失败、网络错误、请求取消和响应解析失败。禁止在请求层直接显示 Toast、Notification 或页面提示文案。
- 接口错误到用户提示、表单字段或页面状态的映射属于业务逻辑，放在对应页面或业务模块的 `helper.ts` 或 `helpers/` 中。
- 页面和组件优先依据稳定的业务错误码处理错误。读取 `RequestError.data` 中的业务错误码前先确认数据结构，禁止依赖服务端错误文案进行流程判断。

### 接口示例

`src/services/types.ts` 中的类型示例

```ts
/** 用户列表查询参数。 */
export type UserListParams = {
  /** 模糊搜索关键词。 */
  keyword?: string
  /** 当前页码。 */
  page: number
  /** 每页数据条数。 */
  pageSize: number
}

/** 用户信息。 */
export interface UserItem {
  /** 用户唯一标识。 */
  id: string
  /** 用户名称。 */
  name: string
}

/** 用户列表响应数据。 */
export interface UserListResponse {
  /** 用户列表。 */
  list: UserItem[]
  /** 用户总数。 */
  total: number
}

/** 创建用户请求体。 */
export interface CreateUserData {
  /** 用户名称。 */
  name: string
}
```

`src/services/user.ts` 中的请求函数示例

```ts
import { request } from "@/utils/request"
import type * as ApiTypes from "./types"

/** 获取用户列表。 */
export const getUserList = (
  params: ApiTypes.UserListParams,
): Promise<ApiTypes.UserListResponse> => {
  return request.get<ApiTypes.UserListResponse>("/users", { params })
}

/** 创建用户。 */
export const createUser = (data: ApiTypes.CreateUserData): Promise<ApiTypes.UserItem> => {
  return request.post<ApiTypes.UserItem>("/users", data)
}
```

## 工具函数（`src/utils`）

- 与具体业务无关、可在整个应用复用的工具放在 `src/utils/`；仅服务于某个页面或业务模块的函数放在对应模块的 `helper.ts` 或 `helpers/` 中。
- 工具函数提升到全局目录前，应确认其不依赖页面组件、业务状态、业务接口或特定业务文案。
- 简单工具文件平铺在 `src/utils/` 下，文件名使用小驼峰，优先按功能类别命名，例如 `date.ts`、`file.ts`、`json.ts`；职责单一且独立的工具可以按函数命名，例如 `cn.ts`、`sleep.ts`。同类工具优先在已有文件中扩展。
- 工具模块需要独立的类型、错误处理或多个内部实现文件时，按功能建立独立目录，例如 `request/`，内部文件按职责拆分，通过目录下的 `index.ts` 暴露公共 API。
- 简单工具直接从对应文件导入，例如 `@/utils/date`；独立模块从目录入口导入，例如 `@/utils/request`。不设置 `src/utils/index.ts` 统一导出，不使用职责模糊的 `lib/`、`common/` 等目录归集工具，也不提前建立暂无实际用途的分类文件或目录。
- 工具函数使用 `const` 箭头函数并具名导出，禁止使用 `function` 声明。
- 每个工具函数都添加简洁的中文 JSDoc，说明用途，必要时注明特殊返回行为。可参考 [cn](src/utils/cn.ts)。

## 验证与交付

### 检查命令

- 不写单元测试文件。
- 按改动选择检查命令。`pnpm lint` 包含 Oxlint 和类型检查，`pnpm build` 包含类型检查和 Vite 构建，也可以单独运行 `pnpm typecheck`。全项目格式检查用 `pnpm format:check`，局部格式检查和修复用 `pnpm exec oxfmt --check <改动文件>` 或 `pnpm exec oxfmt --write <改动文件>`。无关文件的既有诊断单独说明，格式修复限定在本次改动涉及的文件。
- 新增或修改 Tailwind CSS 类名后，从项目根目录执行 `pnpm exec oxlint --fix --deny-warnings <改动文件>`，自动修复规范类名并处理剩余诊断，再执行 `pnpm lint` 确认通过后交付。禁止通过关闭 lint 规则或添加忽略注释规避检查。

### 页面验证

- 修改交互或数据加载后，通过对应页面验证实际流程，覆盖相关的提交中、成功、失败和空数据状态。基础组件可以在前端资产页验证对应的预览场景。

### 响应式验证

- 新增页面或调整布局后，检查所用断点两侧、较窄或较矮的视口，以及 1080p、QHD（2560 × 1440）、4K 和 macOS Retina 的典型使用场景。以浏览器实际可用的 CSS 视口宽高验证布局，并覆盖常见系统缩放或浏览器缩放后的可用空间。
- 检查内容是否被挤压或裁切、页面是否意外横向滚动，以及主要操作是否可达。单独检查高 DPR 下的图片和图标清晰度，可用 1440 × 900 的 CSS 视口和 DPR 2 模拟一种 Retina 场景。

### 交付说明

- 列出本次改动、验证结果和未验证事项。纯文档改动检查格式和链接目标。
