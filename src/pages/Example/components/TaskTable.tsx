import { useEffect, useMemo, useRef, useState, type FC } from "react"
import type { OnChangeFn, RowSelectionState, SortingState } from "@tanstack/react-table"
import { useMemoizedFn } from "ahooks"
import { Table, useTable } from "@/components/ui"
import type { ExampleTask } from "@/services/types"
import { useTaskTablePreferences } from "../hooks/useTaskTablePreferences"
import type { TaskAction } from "../types"
import { TaskColumnSettings } from "./TaskColumnSettings"
import { createTaskTableColumns } from "./taskTableColumns"

export type TaskTableProps = {
  /** 本次加载的唯一标识，用于重置表格纵向滚动位置。 */
  requestId: number
  /** 已提交的筛选条件版本，条件变化时清空选择。 */
  filterRevision: number
  /** 当前页的任务记录。 */
  rows: ExampleTask[]
  /** 是否正在加载列表。 */
  loading: boolean
  /** 列表请求是否失败。 */
  failed: boolean
  /** 当前服务端排序。 */
  sorting: SortingState
  /** 更改服务端排序。 */
  onSortingChange: OnChangeFn<SortingState>
  /** 重新加载列表。 */
  onRetry: () => void
  /** 打开详情抽屉或编辑弹窗。 */
  onAction: (action: TaskAction, trigger: HTMLButtonElement) => void
  /** 删除成功后刷新列表。 */
  onDeleted: () => void
}

export const TaskTable: FC<TaskTableProps> = (props) => {
  const {
    requestId,
    filterRevision,
    rows,
    loading,
    failed,
    sorting,
    onSortingChange,
    onRetry,
    onAction,
    onDeleted,
  } = props
  const columnSettingsRef = useRef<HTMLButtonElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const preferences = useTaskTablePreferences()
  const [selection, setSelection] = useState<{ revision: number; rows: RowSelectionState }>({
    revision: filterRevision,
    rows: {},
  })
  const rowSelection = selection.revision === filterRevision ? selection.rows : {}
  useEffect(() => {
    const container = scrollRef.current
    if (container) container.scrollTop = 0
  }, [requestId])
  const handleAction = useMemoizedFn(onAction)
  const handleDeleted = useMemoizedFn((taskId: string) => {
    setSelection((current) => {
      const next = { ...current.rows }
      delete next[taskId]
      return { ...current, rows: next }
    })
    onDeleted()
  })
  const restoreFocus = useMemoizedFn(() => {
    columnSettingsRef.current?.focus({ preventScroll: true })
  })
  const columns = useMemo(
    () =>
      createTaskTableColumns({
        loading,
        onAction: handleAction,
        onDeleted: handleDeleted,
        restoreFocus,
      }),
    [loading, handleAction, handleDeleted, restoreFocus],
  )

  const table = useTable({
    ...preferences,
    data: rows,
    columns,
    getRowId: (row) => row.id,
    manualPagination: true,
    manualSorting: true,
    enableMultiSort: false,
    sortDescFirst: false,
    columnResizeMode: "onEnd",
    state: { ...preferences.state, sorting, rowSelection },
    onSortingChange,
    onRowSelectionChange: (updater) => {
      setSelection((previous) => {
        const current = previous.revision === filterRevision ? previous.rows : {}

        return {
          revision: filterRevision,
          rows: typeof updater === "function" ? updater(current) : updater,
        }
      })
    },
  })
  const selectedCount = Object.values(rowSelection).filter(Boolean).length

  return (
    <div className="min-w-0">
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-3 px-4 py-2">
        <h2 className="font-semibold">任务列表</h2>
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2">
          {selectedCount > 0 && (
            <span role="status" className="text-sm text-muted-foreground">
              已跨页选择 {selectedCount} 条
            </span>
          )}
          <TaskColumnSettings table={table} triggerRef={columnSettingsRef} />
        </div>
      </div>

      <Table
        table={table}
        aria-label="任务列表"
        className="[&_thead]:bg-muted [&_thead_tr]:hover:bg-muted"
        columnSizing
        virtualize={{ maxHeight: "min(60dvh, 32rem)" }}
        feedback={{
          loading,
          failed,
          loadingText: "正在加载任务…",
          errorText: "任务列表加载失败，请重试。",
          emptyText: "暂无任务",
          emptyDescription: "试试调整筛选条件后重新查询。",
          onRetry,
        }}
        containerProps={{
          ref: scrollRef,
          role: "region",
          "aria-label": "任务表格滚动区域",
          tabIndex: 0,
          className:
            "border-x-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
        }}
      />
    </div>
  )
}
