import { useEffect, useState } from "react"
import { getExampleTaskList } from "@/services/exampleTask"
import type { ExampleTaskListParams, ExampleTaskListResponse } from "@/services/types"
import { defaultTaskFilters, normalizeTaskFilters } from "../helper"
import type { TaskFilters } from "../types"

type TaskListResult = {
  params: ExampleTaskListParams
  total: number
} & ({ status: "success"; list: ExampleTaskListResponse["list"] } | { status: "error" })

/** 统一维护已提交的筛选条件、分页和当前请求结果。 */
export const useTaskList = () => {
  const [params, setParams] = useState<ExampleTaskListParams>({
    ...defaultTaskFilters,
    page: 1,
    pageSize: 10,
  })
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
          setParams((current) => (current === params ? { ...current, page: lastPage } : current))
          return
        }

        setResult({ params, status: "success", list, total })
      } catch {
        if (controller.signal.aborted) return

        setResult((previous) => ({ params, status: "error", total: previous?.total ?? 0 }))
      }
    }

    void load()

    // 切换查询条件或离开页面时取消旧请求，防止旧响应覆盖当前列表。
    return () => controller.abort()
  }, [params])

  const search = (filters: TaskFilters) => {
    setParams((current) => ({ ...current, ...normalizeTaskFilters(filters), page: 1 }))
  }

  const changePage = (page: number) => {
    setParams((current) => ({ ...current, page }))
  }

  const changePageSize = (pageSize: number) => {
    setParams((current) => ({ ...current, pageSize, page: 1 }))
  }

  const reload = () => setParams((current) => ({ ...current }))

  // 仅渲染当前参数对应的结果。加载期间保留上次总数以稳定分页布局。
  const current = result?.params === params ? result : undefined

  return {
    params,
    result: current,
    total: result?.total ?? 0,
    search,
    reset: () => search(defaultTaskFilters),
    changePage,
    changePageSize,
    reload,
  }
}
