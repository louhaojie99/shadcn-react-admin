import type { FC } from "react"
import { SearchForm, type SearchFormItem } from "@/components/SearchForm"
import {
  DatePicker,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui"
import { defaultTaskFilters, taskStatusLabels } from "../helper"
import type { TaskFilters } from "../types"

export type TaskSearchFormProps = {
  /** 是否正在加载列表。 */
  loading: boolean
  /** 应用表单筛选条件。 */
  onSearch: (filters: TaskFilters) => void
  /** 恢复默认筛选条件。 */
  onReset: () => void
}

// 常用字段放在配置前面。折叠时表单仍保留并提交已填写的高级条件。
const items: SearchFormItem<TaskFilters>[] = [
  {
    name: "keyword",
    label: "关键词",
    children: <Input placeholder="任务名称或编号" />,
  },
  {
    name: "status",
    label: "任务状态",
    children: (
      <Select>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" align="start">
          <SelectItem value="all">全部状态</SelectItem>
          {Object.entries(taskStatusLabels).map(([value, label]) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    ),
  },
  {
    name: "project",
    label: "所属项目",
    children: <Input placeholder="输入项目名称" />,
  },
  {
    name: "assignee",
    label: "负责人",
    children: <Input placeholder="输入负责人姓名" />,
  },
  {
    name: "priority",
    label: "优先级",
    children: (field) => (
      <Select
        name={field.name}
        value={field.value || "all"}
        onValueChange={(value) => field.onChange(value === "all" ? "" : value)}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent position="popper" align="start">
          <SelectItem value="all">全部优先级</SelectItem>
          <SelectItem value="高">高</SelectItem>
          <SelectItem value="中">中</SelectItem>
          <SelectItem value="低">低</SelectItem>
        </SelectContent>
      </Select>
    ),
  },
  { name: "team", label: "负责团队", children: <Input placeholder="输入团队名称" /> },
  { name: "source", label: "任务来源", children: <Input placeholder="输入任务来源" /> },
  { name: "createdDate", label: "创建日期", children: <DatePicker /> },
  { name: "dueDateFrom", label: "截止日期（起）", children: <DatePicker /> },
  { name: "dueDateTo", label: "截止日期（止）", children: <DatePicker /> },
]

export const TaskSearchForm: FC<TaskSearchFormProps> = (props) => {
  const { loading, onSearch, onReset } = props

  return (
    <SearchForm<TaskFilters>
      items={items}
      initialValues={defaultTaskFilters}
      showCollapse
      labelPosition="top"
      loading={loading}
      onSearch={onSearch}
      onReset={onReset}
    />
  )
}
