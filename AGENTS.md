# 项目编码规范

## 样式

- 统一使用 Tailwind CSS 工具类编写样式，禁止手写 CSS 样式规则。

## React

- React API 统一使用具名按需导入，禁止使用 `import * as React from "react"` 或默认导入后通过 `React.xxx` 调用。
- 仅作为类型使用的 React API 必须通过 `import type` 导入。

## 组件

- 页面、布局和业务组件优先复用 `@/components/ui` 中已有的组件。
- 所有自定义 React 组件均使用 `const` 箭头函数定义并具名导出，禁止默认导出。
- 组件的 Props 类型使用 `export type XxxProps` 单独定义。为其中声明的每个属性添加简洁的中文 JSDoc，包括嵌套对象和数组项的属性。透传的原生元素和第三方组件属性沿用其类型定义。
- 普通有参组件使用 `export const Xxx: FC<XxxProps> = (props) => { ... }`，通过 `import type` 导入 `FC`。泛型组件使用泛型箭头函数，在参数上标注 Props 类型，以保留调用方的类型推断。无 Props 的组件使用空参数列表。
- 组件只接收完整的 `props` 对象，禁止在参数列表中解构。在函数体开头解构组件使用的属性，可按需设置别名和默认值；后续直接使用解构得到的变量。
- 需要透传剩余属性时，统一命名为 `restProps`，并将其展开到对应元素或子组件。仅整体透传时直接使用 `{...props}`，避免为了重命名而复制对象。
- 导入区、Props 类型声明、组件定义及其他独立代码块之间保留一个空行。

以 `src/components/AsyncButton/index.tsx` 为例：

```tsx
import type { FC, MouseEvent } from "react"
import { useState } from "react"
import { Button, type ButtonProps } from "@/components/ui/Button"

export type AsyncButtonProps = Omit<ButtonProps, "onClick"> & {
  /** 点击时调用，返回 Promise 时自动显示加载状态。 */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void | PromiseLike<unknown>
}

export const AsyncButton: FC<AsyncButtonProps> = (props) => {
  const { onClick: onButtonClick, loading = false, ...restProps } = props

  const [pending, setPending] = useState(false)

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    const result = onButtonClick?.(event)

    if (!result || typeof result.then !== "function") return

    setPending(true)

    try {
      await result
    } finally {
      setPending(false)
    }
  }

  return <Button {...restProps} loading={loading || pending} onClick={handleClick} />
}
```

## 工具函数（`src/utils`）

- 统一使用 `const` 箭头函数并具名导出，禁止使用 `function` 声明工具函数。
- 每个工具函数都必须添加简洁的中文 JSDoc，说明用途，必要时注明特殊返回行为。

```ts
/** 合并类名并处理 Tailwind 样式冲突。 */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
```

## 服务层（`src/services`）

- 仅用于类型定义和接口基础封装，禁止编写业务代码。
- 接口函数应基于项目统一的 Axios 请求封装，仅接收接口所需的 `params` 或 `data`，禁止透传完整的 Axios 配置。
- 接口的请求参数、请求体和响应数据类型统一抽取到 `src/services/types.ts`，禁止在其他服务文件中重复定义。
- `types.ts` 中的类型统一具名导出，其他服务文件通过 `import type * as ApiTypes from "./types"` 导入，并使用 `ApiTypes.xxx` 引用类型，禁止声明 TypeScript `namespace`。
- 每个类型及其每一个属性都必须添加简洁的中文 JSDoc，说明含义；接口函数必须标注准确的返回类型。
- 文件内所有函数统一使用 `const` 箭头函数，禁止使用 `function` 声明；接口函数必须具名导出，并添加简洁的中文 JSDoc 说明接口用途。
- 服务文件仅保留当前接口所需的类型和请求函数，禁止添加无关内容。

`src/services/types.ts`：

```ts
/** 用户列表查询参数。 */
export interface UserListParams {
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

`src/services/user.ts`：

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
