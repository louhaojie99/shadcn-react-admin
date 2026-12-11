import { useEffect, useState } from "react"
import { useSetState } from "ahooks"
import { getExampleTaskList } from "@/services/exampleTask"
import type { ExampleTaskListParams, ExampleTaskListResponse } from "@/services/types"
import { defaultTaskFilters, normalizeTaskFilters } from "../helper"
import type { TaskFilters } from "../types"

type TaskListResult = {
  request: TaskListRequest
  total: number
} & ({ status: "success"; list: ExampleTaskListResponse["list"] } | { status: "error" })

interface TaskListRequest {
  id: number
  params: ExampleTaskListParams
}

const initialParams: ExampleTaskListParams = { ...defaultTaskFilters, page: 1, pageSize: 10 }

/** 统一维护已提交的筛选条件、分页和当前请求结果。 */
export const useTaskList = () => {
  const [request, setRequest] = useSetState<TaskListRequest>({ id: 0, params: initialParams })
  const { params } = request
  const [result, setResult] = useState<TaskListResult>()

  useEffect(() => {
    const controller = new AbortController()

    const load = async () => {
      try {
        const { list, total } = await getExampleTaskList(params, controller.signal)
        if (controller.signal.aborted) return

        // 删除末页最后一条，或编辑导致记录移出筛选结果时，回到有效页。
        const lastPage = Math.max(1, Math.ceil(total / params.pageSize))
        if (params.page > lastPage) {
          setRequest((current) =>
            current.id === request.id
              ? { id: current.id + 1, params: { ...current.params, page: lastPage } }
              : null,
          )
          return
        }

        setResult({ request, status: "success", list, total })
      } catch {
        if (controller.signal.aborted) return

        setResult((previous) => ({ request, status: "error", total: previous?.total ?? 0 }))
      }
    }

    void load()

    // 切换查询条件或离开页面时取消旧请求，防止旧响应覆盖当前列表。
    return () => controller.abort()
  }, [params, request, setRequest])

  const loadWith = (changes: Partial<ExampleTaskListParams> = {}) => {
    setRequest((current) => ({ id: current.id + 1, params: { ...current.params, ...changes } }))
  }

  const search = (filters: TaskFilters) => loadWith({ ...normalizeTaskFilters(filters), page: 1 })

  // 仅渲染当前参数对应的结果。加载期间保留上次总数以稳定分页布局。
  const current = result?.request === request ? result : undefined

  return {
    params,
    requestId: request.id,
    result: current,
    total: result?.total ?? 0,
    search,
    reset: () => search(defaultTaskFilters),
    changePage: (page: number) => loadWith({ page }),
    changePageSize: (pageSize: number) => loadWith({ pageSize, page: 1 }),
    reload: () => loadWith(),
  }
}
