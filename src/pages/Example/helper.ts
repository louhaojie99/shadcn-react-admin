import type { ExampleTaskStatus } from "@/services/types"
import { RequestError } from "@/utils/request"
import type { TaskFilters } from "./types"

export const taskStatusLabels: Record<ExampleTaskStatus, string> = {
  pending: "待处理",
  "in-progress": "进行中",
  completed: "已完成",
}

export const defaultTaskFilters: TaskFilters = {
  keyword: "",
  status: "all",
  project: "",
  assignee: "",
  priority: "",
  team: "",
  source: "",
  createdDate: "",
  dueDateFrom: "",
  dueDateTo: "",
}

/** 去除筛选项首尾空白后再发起查询。 */
export const normalizeTaskFilters = (filters: TaskFilters): TaskFilters => ({
  ...filters,
  keyword: filters.keyword.trim(),
  project: filters.project.trim(),
  assignee: filters.assignee.trim(),
  priority: filters.priority.trim(),
  team: filters.team.trim(),
  source: filters.source.trim(),
})

/** 将接口错误转换为当前任务操作的反馈文案。 */
export const getTaskMutationError = (error: unknown, fallback: string): string => {
  if (error instanceof RequestError) {
    const { data } = error
    if (
      typeof data === "object" &&
      data !== null &&
      "code" in data &&
      data.code === "TASK_NOT_FOUND"
    ) {
      return "这条任务已不存在，请刷新列表。"
    }
  }

  return fallback
}
