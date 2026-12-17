import { useRef, useState } from "react"
import { Pagination } from "@/components/ui"
import type { ExampleTask } from "@/services/types"
import { TaskDetailsDrawer } from "./components/TaskDetailsDrawer"
import { TaskDialog } from "./components/TaskDialog"
import { TaskSearchForm } from "./components/TaskSearchForm"
import { TaskTable } from "./components/TaskTable"
import { taskPageSizes } from "./helper"
import { useTaskList } from "./hooks/useTaskList"
import type { TaskAction } from "./types"

const emptyRows: ExampleTask[] = []

export const Example = () => {
  const {
    params,
    requestId,
    filterRevision,
    sorting,
    changeSorting,
    result,
    total,
    search,
    reset,
    changePage,
    changePageSize,
    reload,
  } = useTaskList()
  const [action, setAction] = useState<TaskAction>()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const dialogTriggerRef = useRef<HTMLButtonElement>(null)
  const loading = result === undefined
  const failed = result?.status === "error"
  const rows = result?.status === "success" ? result.list : emptyRows

  const restoreActionFocus = (event: Event) => {
    event.preventDefault()
    const trigger = dialogTriggerRef.current
    if (trigger?.isConnected) trigger.focus()
    else headingRef.current?.focus()
  }

  return (
    <div className="grid w-full min-w-0 gap-4 px-4 py-6 sm:px-6 sm:py-8">
      <header>
        <h1 ref={headingRef} tabIndex={-1} className="w-fit text-xl font-semibold tracking-tight">
          业务页面示例
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          任务记录为演示数据，刷新浏览器后会还原。
        </p>
      </header>

      {/* 表单维护编辑中的筛选值，查询与重置统一交给列表 Hook 并回到第一页。 */}
      <section aria-label="任务筛选" className="min-w-0 rounded-lg border bg-background p-4 sm:p-5">
        <TaskSearchForm loading={loading} onSearch={search} onReset={reset} />
      </section>

      <section aria-label="任务查询结果" className="min-w-0 rounded-lg border bg-background">
        <TaskTable
          requestId={requestId}
          filterRevision={filterRevision}
          rows={rows}
          loading={loading}
          failed={failed}
          sorting={sorting}
          onSortingChange={changeSorting}
          onRetry={reload}
          onDeleted={reload}
          onAction={(nextAction, trigger) => {
            dialogTriggerRef.current = trigger
            setAction(nextAction)
          }}
        />
        <div className={rows.length > 0 ? "p-4" : "border-t p-4"}>
          <Pagination
            page={params.page}
            pageSize={params.pageSize}
            pageSizes={taskPageSizes}
            total={total}
            disabled={loading || failed}
            onPageChange={changePage}
            onPageSizeChange={changePageSize}
          />
        </div>
      </section>

      {action?.mode === "view" && (
        <TaskDetailsDrawer
          task={action.task}
          onClose={() => setAction(undefined)}
          onCloseAutoFocus={restoreActionFocus}
        />
      )}

      {action?.mode === "edit" && (
        <TaskDialog
          key={action.task.id}
          task={action.task}
          onClose={() => setAction(undefined)}
          onSuccess={() => {
            setAction(undefined)
            reload()
          }}
          onCloseAutoFocus={restoreActionFocus}
        />
      )}
    </div>
  )
}
