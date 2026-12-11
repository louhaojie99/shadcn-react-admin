import type { ExampleTask } from "@/services/types"

type TaskColumn = {
  key: keyof ExampleTask
  label: string
  widthClassName: string
}

// 中间字段列共用一份配置，表头、数据单元格、显隐选项和详情都沿用字段顺序。
export const taskColumns = [
  { key: "id", label: "任务编号", widthClassName: "min-w-28" },
  { key: "name", label: "任务名称", widthClassName: "min-w-48" },
  { key: "project", label: "所属项目", widthClassName: "min-w-28" },
  { key: "assignee", label: "负责人", widthClassName: "min-w-24" },
  { key: "status", label: "任务状态", widthClassName: "min-w-28" },
  { key: "priority", label: "优先级", widthClassName: "min-w-20" },
  { key: "team", label: "负责团队", widthClassName: "min-w-28" },
  { key: "source", label: "任务来源", widthClassName: "min-w-28" },
  { key: "createdDate", label: "创建日期", widthClassName: "min-w-32" },
  { key: "dueDate", label: "截止日期", widthClassName: "min-w-32" },
] as const satisfies readonly TaskColumn[]

export type TaskColumnKey = (typeof taskColumns)[number]["key"]
