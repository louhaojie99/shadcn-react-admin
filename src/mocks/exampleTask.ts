import type {
  ExampleTask,
  ExampleTaskListParams,
  ExampleTaskListResponse,
  ExampleTaskPriority,
  ExampleTaskSortField,
  ExampleTaskStatus,
  ExampleTaskUpdateData,
} from "@/services/types"
import { sleep } from "@/utils/sleep"

const projects = [
  { name: "会员运营", tasks: ["核对积分明细", "更新会员权益说明", "复核活动名单"] },
  { name: "订单管理", tasks: ["排查待发货订单", "复核退款记录", "整理对账差异"] },
  { name: "内容管理", tasks: ["审核待发布内容", "更新素材分类", "补充发布记录"] },
  { name: "数据看板", tasks: ["校验日报指标", "优化趋势图说明", "补充数据字典"] },
]
const assignees = ["林晓", "周宁", "许清", "陈悦"]
const statuses: ExampleTaskStatus[] = ["in-progress", "pending", "completed"]
const priorities: readonly ExampleTaskPriority[] = ["高", "中", "低"]
const teams = ["运营组", "履约组", "内容组", "数据组"]
const sources = ["例行巡检", "业务提报", "数据监控"]
const sortableFields: readonly ExampleTaskSortField[] = ["id", "name", "createdDate", "dueDate"]
const taskCollator = new Intl.Collator("zh-CN", { numeric: true })

// 模拟服务端记录，页面切换后保留编辑结果，刷新浏览器后重新生成。
let tasks: ExampleTask[] = Array.from({ length: 5000 }, (_, index) => {
  const project = projects[index % projects.length]
  const group = Math.floor(index / projects.length)

  return {
    id: `TASK-${String(index + 1).padStart(3, "0")}`,
    name: `${project.tasks[group % project.tasks.length]} · 第 ${group + 1} 批`,
    project: project.name,
    assignee: assignees[(index + group) % assignees.length],
    status: statuses[index % statuses.length],
    priority: priorities[index % priorities.length],
    team: teams[index % teams.length],
    source: sources[group % sources.length],
    createdDate: `2026-12-${String(1 + (index % 10)).padStart(2, "0")}`,
    dueDate: `2026-12-${String(12 + (index % 20)).padStart(2, "0")}`,
  }
})

/** 识别接口支持的任务状态。 */
const isTaskStatus = (value: unknown): value is ExampleTaskStatus => {
  return statuses.some((status) => status === value)
}

/** 模拟任务列表接口，对全部记录筛选后再分页。 */
const getTaskList = (params: ExampleTaskListParams): ExampleTaskListResponse => {
  const {
    keyword,
    status,
    project,
    assignee,
    priority,
    team,
    source,
    createdDate,
    dueDateFrom,
    dueDateTo,
    sortBy,
    sortOrder,
    page,
    pageSize,
  } = params
  const query = keyword.toLowerCase()
  const matching = tasks.filter((task) => {
    return (
      (task.name.toLowerCase().includes(query) || task.id.toLowerCase().includes(query)) &&
      (status === "all" || task.status === status) &&
      task.project.includes(project) &&
      task.assignee.includes(assignee) &&
      (priority === "all" || task.priority === priority) &&
      task.team.includes(team) &&
      task.source.includes(source) &&
      (!createdDate || task.createdDate === createdDate) &&
      (!dueDateFrom || task.dueDate >= dueDateFrom) &&
      (!dueDateTo || task.dueDate <= dueDateTo)
    )
  })
  if (sortBy && sortOrder) {
    const direction = sortOrder === "desc" ? -1 : 1
    matching.sort((first, second) => {
      return taskCollator.compare(first[sortBy], second[sortBy]) * direction
    })
  }
  const start = (page - 1) * pageSize

  return { list: matching.slice(start, start + pageSize), total: matching.length }
}

/** 校验更新接口接收的 JSON 请求体。 */
const isTaskUpdateData = (data: unknown): data is ExampleTaskUpdateData => {
  return (
    typeof data === "object" &&
    data !== null &&
    "name" in data &&
    typeof data.name === "string" &&
    data.name.trim().length > 0 &&
    "status" in data &&
    isTaskStatus(data.status)
  )
}

/** 读取正整数分页参数，无效值回退到默认值。 */
const readPageNumber = (value: string | null, fallback: number): number => {
  const number = Number(value)
  return Number.isSafeInteger(number) && number > 0 ? number : fallback
}

/** 拦截示例服务的 HTTP 请求，模拟响应耗时、JSON 接口和 HTTP 错误。 */
export const mockExampleTaskRequest: typeof fetch = async (input, init) => {
  const request = new Request(
    input instanceof Request ? input : new URL(input, location.origin),
    init,
  )
  const { pathname, searchParams } = new URL(request.url)
  const route = pathname.match(/\/example\/tasks(?:\/([^/]+))?$/)

  await sleep(450)
  request.signal.throwIfAborted()

  if (!route) return Response.json({ code: "ROUTE_NOT_FOUND" }, { status: 404 })

  const id = route[1] ? decodeURIComponent(route[1]) : undefined

  if (request.method === "GET" && !id) {
    const status = searchParams.get("status")
    const priority = priorities.find((value) => value === searchParams.get("priority"))
    const sortBy = sortableFields.find((field) => field === searchParams.get("sortBy"))
    const sortOrder = searchParams.get("sortOrder")
    return Response.json(
      getTaskList({
        keyword: searchParams.get("keyword") ?? "",
        status: isTaskStatus(status) ? status : "all",
        project: searchParams.get("project") ?? "",
        assignee: searchParams.get("assignee") ?? "",
        priority: priority ?? "all",
        team: searchParams.get("team") ?? "",
        source: searchParams.get("source") ?? "",
        createdDate: searchParams.get("createdDate") ?? "",
        dueDateFrom: searchParams.get("dueDateFrom") ?? "",
        dueDateTo: searchParams.get("dueDateTo") ?? "",
        sortBy,
        sortOrder: sortOrder === "asc" || sortOrder === "desc" ? sortOrder : undefined,
        page: readPageNumber(searchParams.get("page"), 1),
        pageSize: readPageNumber(searchParams.get("pageSize"), 10),
      }),
    )
  }

  if (request.method === "PATCH" && id) {
    const data: unknown = await request.json()
    if (!isTaskUpdateData(data)) return Response.json({ code: "INVALID_TASK" }, { status: 400 })
    if (!tasks.some((task) => task.id === id)) {
      return Response.json({ code: "TASK_NOT_FOUND" }, { status: 404 })
    }

    const { name, status } = data
    tasks = tasks.map((task) => (task.id === id ? { ...task, name, status } : task))
    return new Response(null, { status: 204 })
  }

  if (request.method === "DELETE" && id) {
    tasks = tasks.filter((task) => task.id !== id)
    return new Response(null, { status: 204 })
  }

  return Response.json({ code: "METHOD_NOT_ALLOWED" }, { status: 405 })
}
