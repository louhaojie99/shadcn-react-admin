import type { ColumnPinningState, ColumnSizingState, VisibilityState } from "@tanstack/react-table"
import type { ExampleTaskStatus } from "@/services/types"
import { RequestError } from "@/utils/request"
import { taskColumnMaxWidth, taskColumnMinWidth, taskColumns } from "./taskColumns"
import type { TaskFilters } from "./types"

export const taskStatusLabels: Record<ExampleTaskStatus, string> = {
  pending: "待处理",
  "in-progress": "进行中",
  completed: "已完成",
}

export const defaultTaskPageSize = 5000
export const taskPageSizes = [10, 20, 50, defaultTaskPageSize]

export const defaultTaskFilters: TaskFilters = {
  keyword: "",
  status: "all",
  project: "",
  assignee: "",
  priority: "all",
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
  team: filters.team.trim(),
  source: filters.source.trim(),
})

/** 将浏览器保存的可见字段列表转换为表格列显隐状态。 */
export const getTaskColumnVisibility = (storedKeys: unknown): VisibilityState => {
  if (!Array.isArray(storedKeys)) return {}

  return Object.fromEntries(taskColumns.map(({ key }) => [key, storedKeys.includes(key)]))
}

/** 读取已保存列宽，丢弃已移除的列和无效尺寸。 */
export const getTaskColumnSizing = (stored: unknown): ColumnSizingState => {
  if (typeof stored !== "object" || stored === null) return {}

  const entries = new Map<string, unknown>(Object.entries(stored))
  const widths: ColumnSizingState = {}
  for (const { key } of taskColumns) {
    const width = entries.get(key)
    if (typeof width === "number" && Number.isFinite(width)) {
      widths[key] = Math.min(taskColumnMaxWidth, Math.max(taskColumnMinWidth, width))
    }
  }

  return widths
}

/** 读取固定列偏好，保留选择与操作列并移除重复字段。 */
export const getTaskColumnPinning = (stored: unknown): ColumnPinningState => {
  const used = new Set<string>()
  const readSide = (value: unknown): string[] => {
    if (!Array.isArray(value)) return []

    const keys: string[] = []
    for (const key of value) {
      if (
        typeof key !== "string" ||
        used.has(key) ||
        !taskColumns.some((column) => column.key === key)
      )
        continue
      used.add(key)
      keys.push(key)
    }
    return keys
  }
  const left =
    typeof stored === "object" && stored !== null && "left" in stored ? stored.left : undefined
  const right =
    typeof stored === "object" && stored !== null && "right" in stored ? stored.right : undefined

  return { left: ["selection", ...readSide(left)], right: [...readSide(right), "actions"] }
}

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
