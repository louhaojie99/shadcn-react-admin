/** 演示账号信息。 */
export interface DemoAccount {
  /** 登录名。 */
  username: string
  /** 登录密码。 */
  password: string
}

/** 登录请求数据。 */
export interface LoginData {
  /** 登录名。 */
  username: string
  /** 登录密码。 */
  password: string
}

/** 登录成功后返回的用户信息。 */
export interface UserInfo {
  /** 登录名。 */
  username: string
  /** 用户显示名称。 */
  displayName: string
}

/** 示例任务状态。 */
export type ExampleTaskStatus = "pending" | "in-progress" | "completed"

/** 示例任务优先级。 */
export type ExampleTaskPriority = "高" | "中" | "低"

/** 示例任务列表允许排序的字段。 */
export type ExampleTaskSortField = "id" | "name" | "createdDate" | "dueDate"

/** 示例任务列表查询参数。 */
export interface ExampleTaskListParams {
  /** 任务名称或编号关键词。 */
  keyword: string
  /** 任务状态，all 表示全部。 */
  status: ExampleTaskStatus | "all"
  /** 所属项目关键词。 */
  project: string
  /** 负责人关键词。 */
  assignee: string
  /** 优先级，all 表示全部。 */
  priority: ExampleTaskPriority | "all"
  /** 负责团队关键词。 */
  team: string
  /** 任务来源关键词。 */
  source: string
  /** 创建日期，空字符串表示不限。 */
  createdDate: string
  /** 最早截止日期（含当天）。 */
  dueDateFrom: string
  /** 最晚截止日期（含当天）。 */
  dueDateTo: string
  /** 排序字段，省略时保留默认顺序。 */
  sortBy?: ExampleTaskSortField
  /** 排序方向。 */
  sortOrder?: "asc" | "desc"
  /** 从 1 开始的当前页码。 */
  page: number
  /** 每页数据条数。 */
  pageSize: number
}

/** 示例任务数据。 */
export interface ExampleTask {
  /** 任务编号。 */
  id: string
  /** 任务名称。 */
  name: string
  /** 所属项目。 */
  project: string
  /** 负责人。 */
  assignee: string
  /** 任务状态。 */
  status: ExampleTaskStatus
  /** 处理优先级。 */
  priority: ExampleTaskPriority
  /** 负责处理的团队名称。 */
  team: string
  /** 任务来源。 */
  source: string
  /** 创建日期，格式为 YYYY-MM-DD。 */
  createdDate: string
  /** 截止日期，格式为 YYYY-MM-DD。 */
  dueDate: string
}

/** 示例任务列表响应。 */
export interface ExampleTaskListResponse {
  /** 当前页的任务。 */
  list: ExampleTask[]
  /** 筛选后的任务总数。 */
  total: number
}

/** 示例任务编辑请求体。 */
export interface ExampleTaskUpdateData {
  /** 任务名称。 */
  name: string
  /** 任务状态。 */
  status: ExampleTaskStatus
}
