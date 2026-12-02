# 项目编码规范

## 样式

- 统一使用 Tailwind CSS 工具类编写样式，禁止手写 CSS 样式规则。

## React

- React API 统一使用具名按需导入，禁止使用 `import * as React from "react"` 或默认导入后通过 `React.xxx` 调用。
- 仅作为类型使用的 React API 必须通过 `import type` 导入。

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
