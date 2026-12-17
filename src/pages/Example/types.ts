import type { ExampleTask, ExampleTaskListParams } from "@/services/types"

/** 筛选表单字段，分页参数由列表统一管理。 */
export type TaskFilters = Omit<ExampleTaskListParams, "page" | "pageSize" | "sortBy" | "sortOrder">

/** 查看或编辑的任务记录。 */
export type TaskAction = {
  /** 当前操作。 */
  mode: "view" | "edit"
  /** 正在操作的任务。 */
  task: ExampleTask
}
