import { useState } from "react"
import { SearchForm } from "@/components/SearchForm"
import { SearchSelect } from "@/components/SearchSelect"
import { TabsSelect } from "@/components/TabsSelect"
import {
  DatePicker,
  FormControl,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui"
import { sleep } from "@/utils/sleep"
import { PreviewCard } from "./PreviewCard"

const statuses = [
  { label: "全部状态", value: "all" },
  { label: "未开始", value: "planned" },
  { label: "进行中", value: "in-progress" },
  { label: "已完成", value: "completed" },
]

const categories = [
  {
    key: "collaboration",
    label: "办公协作",
    options: [
      { label: "文档管理", value: "documents" },
      { label: "任务协作", value: "tasks" },
      { label: "消息中心", value: "messages" },
    ],
  },
  {
    key: "operations",
    label: "运营管理",
    options: [
      { label: "数据看板", value: "dashboard" },
      { label: "内容管理", value: "content" },
    ],
  },
]

const projects = categories.flatMap((category) => category.options)
const projectFilters = [{ label: "全部项目", value: "all" }, ...projects]

type SearchValues = {
  /** 所属项目。 */
  project: string
  /** 项目状态。 */
  status: string
  /** 任务名称关键词。 */
  keyword: string
  /** 任务编号。 */
  code: string
  /** 截止日期。 */
  dueDate: string
}

const initialValues: SearchValues = {
  project: "all",
  status: "all",
  keyword: "",
  code: "",
  dueDate: "",
}

export const SearchPreviews = () => {
  const [submitted, setSubmitted] = useState<SearchValues>()

  return (
    <>
      <PreviewCard
        title="SearchForm"
        description="配置式查询表单，支持自适应列、展开收起、查询与重置。"
        path="src/components/SearchForm"
        fullWidth
      >
        <div className="grid w-full min-w-0 gap-3">
          <SearchForm<SearchValues>
            initialValues={initialValues}
            showCollapse
            items={[
              {
                name: "project",
                label: "所属项目",
                render: (field, disabled) => (
                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={disabled}
                  >
                    <FormControl>
                      <SelectTrigger ref={field.ref} onBlur={field.onBlur} className="w-full">
                        <SelectValue placeholder="请选择项目" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent position="popper" align="start">
                      {projectFilters.map((project) => (
                        <SelectItem key={project.value} value={project.value}>
                          {project.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ),
              },
              {
                name: "status",
                label: "任务状态",
                render: (field, disabled) => (
                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={disabled}
                  >
                    <FormControl>
                      <SelectTrigger ref={field.ref} onBlur={field.onBlur} className="w-full">
                        <SelectValue placeholder="请选择状态" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent position="popper" align="start">
                      {statuses.map((status) => (
                        <SelectItem key={status.value} value={status.value}>
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ),
              },
              {
                name: "keyword",
                label: "任务名称",
                render: (field) => (
                  <FormControl>
                    <Input {...field} placeholder="请输入任务名称" />
                  </FormControl>
                ),
              },
              {
                name: "code",
                label: "任务编号",
                render: (field) => (
                  <FormControl>
                    <Input {...field} placeholder="请输入任务编号" />
                  </FormControl>
                ),
              },
              {
                name: "dueDate",
                label: "截止日期",
                render: ({ onChange, ...field }, disabled) => (
                  <FormControl>
                    <DatePicker {...field} onValueChange={onChange} disabled={disabled} />
                  </FormControl>
                ),
              },
            ]}
            onSearch={async (values) => {
              await sleep(400)
              setSubmitted(values)
            }}
            onReset={() => setSubmitted(undefined)}
          />
          {submitted && (
            <p role="status" className="text-sm wrap-break-word text-muted-foreground">
              查询条件：{JSON.stringify(submitted)}
            </p>
          )}
        </div>
      </PreviewCard>
      <PreviewCard
        title="SearchSelect"
        description="在下拉框内搜索选项，支持选中回显与清空。"
        path="src/components/SearchSelect"
      >
        <div className="grid w-full gap-4">
          <SearchSelect
            aria-label="选择项目"
            options={projects}
            placeholder="选择项目"
            defaultValue="documents"
            searchPlaceholder="搜索项目"
            allowClear
          />
          <SearchSelect
            aria-label="选择多个项目"
            mode="multiple"
            options={projects}
            placeholder="选择多个项目"
            defaultValue={["documents", "tasks"]}
            allowClear
          />
        </div>
      </PreviewCard>
      <PreviewCard
        title="TabsSelect"
        description="按分类切换选项，单选和多选均支持跨分类回显。"
        path="src/components/TabsSelect"
      >
        <div className="grid w-full gap-4">
          <TabsSelect
            aria-label="按分类选择项目"
            groups={categories}
            placeholder="按分类选择项目"
            allowClear
          />
          <TabsSelect
            aria-label="按分类选择多个项目"
            groups={categories}
            mode="multiple"
            placeholder="按分类选择多个项目"
            defaultValue={["tasks", "dashboard"]}
            allowClear
          />
        </div>
      </PreviewCard>
    </>
  )
}
