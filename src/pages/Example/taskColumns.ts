import type { ExampleTask, ExampleTaskSortField } from "@/services/types"

type TaskColumn = {
  key: keyof ExampleTask
  label: string
  width: number
}

export const taskColumns: readonly TaskColumn[] = [
  { key: "id", label: "任务编号", width: 128 },
  { key: "name", label: "任务名称", width: 224 },
  { key: "project", label: "所属项目", width: 112 },
  { key: "assignee", label: "负责人", width: 96 },
  { key: "status", label: "任务状态", width: 112 },
  { key: "priority", label: "优先级", width: 80 },
  { key: "team", label: "负责团队", width: 112 },
  { key: "source", label: "任务来源", width: 112 },
  { key: "createdDate", label: "创建日期", width: 128 },
  { key: "dueDate", label: "截止日期", width: 128 },
]

const taskSortFields: readonly ExampleTaskSortField[] = ["id", "name", "createdDate", "dueDate"]

export const isTaskSortField = (field: string): field is ExampleTaskSortField =>
  taskSortFields.some((key) => key === field)

export const taskColumnMinWidth = 80
export const taskColumnMaxWidth = 480
