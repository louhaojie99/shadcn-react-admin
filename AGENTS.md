# 项目编码规范

## Git 规则

- 默认不自动提交代码。仅当用户发送【生成commit】时生成 Commit Message 文本，不执行任何 Git 命令。
- Commit Message 遵循 Commitlint Angular 规范，使用中文，格式为 `<type>(<scope>): <subject>`。

## 规范文件维护

- 只有用户主动要求新增或修改项目规范时，AI 才能编辑 `AGENTS.md`，且改动仅限于用户要求的内容。

## 目录与路由

- 页面放在 `src/pages/<页面名>/`。仅供当前页面使用的子组件放在该页面的 `components/` 下。业务组件需要跨页面复用时，再提取到 `src/components/`。
- `src/components/ui/` 存放与业务无关的基础组件。基础组件通过 Props 接收数据和回调，不直接导入页面模块或调用业务接口。页面、布局和业务组件优先复用这里已有的组件。
- 路由在 `src/router/index.ts` 集中注册。页面需要路由级加载、提交或重定向时，在该页面目录的 `route.ts` 中定义相应的 `loader` 或 `action`。
- 仅供当前页面或业务模块使用的纯计算、校验、数据转换和错误映射放在对应模块的 `helpers/` 下；业务专用 Hook 放在对应模块的 `hooks/` 下。
- 业务模块内不设置 `stores/`。确需使用全局状态仓库时，统一放在 `src/stores/` 下并按业务域拆分；组件或页面的局部状态仍由组件、表单或业务 Hook 管理。
- 不得仅为了缩短页面文件而将业务逻辑移动到全局 `src/utils/`、`src/hooks/` 或 `src/stores/`，是否提升到全局目录以实际复用范围为准。
- 图片、SVG 图标、字体和视频分别放在 `src/assets/images/`、`src/assets/icons/`、`src/assets/fonts/` 和 `src/assets/videos/`。仅供单个业务模块使用且无需跨模块复用的资源，可以就近放在该模块的 `assets/` 下。

## React 组件

### 导入与声明

- React 运行时 API 使用具名导入。禁止使用 `import * as React from "react"` 或通过默认导入调用 `React.xxx`。仅用于类型的 React API 使用 `import type` 导入。
- 所有自定义 React 组件使用 `const` 箭头函数定义并具名导出，禁止默认导出。
- 普通有 Props 的组件使用 `export const Xxx: FC<XxxProps> = (props) => { ... }`。泛型组件使用泛型箭头函数，在 `props` 参数上标注 Props 类型，以保留调用方的类型推断。无 Props 的组件使用空参数列表 `()`。
- 导入区、Props 类型声明、组件定义及其他独立代码块之间保留一个空行。

### Props 与透传

- 使用 `export type XxxProps` 单独定义组件的 Props 类型。自定义属性逐项添加简洁的中文 JSDoc，包括嵌套对象的属性和数组中对象项的属性。
- 自定义回调在 Props 类型中明确声明参数和返回类型。透传的原生元素或第三方组件属性（含回调）沿用其类型定义。
- 有 Props 的组件接收完整的 `props` 对象。在函数体开头解构所用属性，按需设置别名和默认值，后续直接使用解构得到的变量。禁止在参数列表中解构。
- 解构后需要透传剩余属性时，统一命名为 `restProps`，并展开到对应元素或子组件。仅整体透传时，直接使用 `{...props}`。

组件声明、回调签名和属性透传可参考 [AsyncButton](src/components/AsyncButton/index.tsx)。

### 状态与渲染

- 将 props 及其包含的对象和数组视为只读。能从当前 props 或 state 推导出的值在渲染时计算，避免重复保存为 state。
- 在 Effect 中注册监听器、建立订阅或启动定时器时，在同一个 Effect 返回的清理函数中移除监听器、取消订阅或清除定时器。
- 列表项可能插入、删除或重排时，使用同级唯一且稳定的标识作为 `key`，例如数据项的 `id`。禁止在这些列表中使用数组下标作为 `key`。

### 文件大小与拆分

- **每个新建的页面或组件文件最多 350 行**，拆出的子组件文件也单独计数。行数包括导入、类型、注释和空行。禁止通过压缩代码或删除空行规避上限。
- 对已有超过 350 行的文件做局部修复时，可以保留现有结构。向这类文件新增独立功能时，将功能放入单独模块。重构时按职责拆分。
- 简单派生表达式可就地编写。复杂或重复的纯计算、数据转换提取为函数。多个组件需要复用的状态管理逻辑或副作用封装为自定义 Hook（`useXxx`）。承担独立渲染职责的界面区块拆为子组件。

## 样式

- 统一使用 Tailwind CSS 工具类编写样式，禁止手写 CSS 样式规则。项目现有的主题配置和全局基础样式位于 `src/styles/`。

## 服务层（`src/services`）

- 服务层仅负责接口类型定义和 HTTP 请求封装，每个服务文件只保留对应接口所需的内容，禁止编写业务逻辑。现有的 `src/services/auth.ts` 是本地登录演示，新增后端接口时参照下方示例。
- 接口函数统一使用 `@/utils/request` 导出的 `request`。函数参数仅包含接口所需的 `params` 或 `data`，禁止向调用方透传完整的请求配置。
- 请求参数、请求体和响应数据类型集中在 `src/services/types.ts` 中定义并具名导出。每个类型及其每个属性都添加简洁的中文 JSDoc。
- 其他服务文件统一使用 `import type * as ApiTypes from "./types"` 导入接口类型，通过 `ApiTypes.Xxx` 引用。禁止重复定义接口类型或声明 TypeScript `namespace`。
- 服务文件内所有函数使用 `const` 箭头函数。接口函数必须具名导出，添加简洁的中文 JSDoc 说明用途，并显式标注准确的返回类型。
- 请求层负责保留 HTTP 状态码和服务端错误数据，并抛出结构化请求错误。禁止在请求层直接显示 Toast、Notification 或页面提示文案。
- 接口错误到用户提示、表单字段或页面状态的映射属于业务逻辑，放在对应页面或业务模块的 `helpers/` 中。
- 页面和组件优先依据稳定的业务错误码处理错误，禁止依赖服务端错误文案进行流程判断。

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

- 工具文件使用小驼峰命名，例如 `authSession.ts`。
- 与具体业务无关、可在整个应用复用的工具放在 `src/utils/`；仅服务于某个页面或业务模块的函数放在对应模块的 `helpers/`。
- 工具函数提升到全局目录前，应确认其不依赖页面组件、业务状态、业务接口或特定业务文案。
- 工具函数使用 `const` 箭头函数并具名导出，禁止使用 `function` 声明。
- 每个工具函数都添加简洁的中文 JSDoc，说明用途，必要时注明特殊返回行为。可参考 [cn](src/utils/lib/cn.ts)。

## 测试与验证

- 不写单元测试文件。
- 按改动选择检查命令。`pnpm lint` 检查代码，`pnpm format:check` 检查格式，`pnpm typecheck` 检查类型。需要验证构建时运行 `pnpm build`，该命令已包含类型检查。
