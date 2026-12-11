import { useEffect, useRef, type FC } from "react"
import {
  Button,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui"
import type { ExampleTask } from "@/services/types"
import { useLocalStorageState, useSelections } from "ahooks"
import { cn } from "@/utils/cn"
import { taskColumns, type TaskColumnKey } from "../taskColumns"
import type { TaskAction } from "../types"
import { DeleteTaskButton } from "./DeleteTaskButton"
import { TaskColumnSettings } from "./TaskColumnSettings"
import { TaskStatusTag } from "./TaskStatusTag"
import { TaskTableFeedback } from "./TaskTableFeedback"

export type TaskTableProps = {
  /** 本次加载的唯一标识，用于重置当前页选中状态。 */
  requestId: number
  /** 当前页的任务记录。 */
  rows: readonly ExampleTask[]
  /** 是否正在加载列表。 */
  loading: boolean
  /** 列表请求是否失败。 */
  failed: boolean
  /** 重新加载列表。 */
  onRetry: () => void
  /** 打开详情抽屉或编辑弹窗。 */
  onAction: (action: TaskAction, trigger: HTMLButtonElement) => void
  /** 删除成功后刷新列表。 */
  onDeleted: () => void
}

// 固定列在 th、td 上设置 sticky，表格自身的容器负责横向滚动。
const leftColumnClass =
  "sticky left-0 z-10 w-12 min-w-12 px-3 text-center has-[[role=checkbox]]:pr-3"
const rightColumnClass = "sticky right-0 z-10 w-40 min-w-40 px-2"
const fixedCellClass = "bg-background group-hover:bg-muted group-data-[state=selected]:bg-muted"
const allColumnKeys = taskColumns.map(({ key }) => key)

const renderTaskValue = (task: ExampleTask, key: TaskColumnKey) => {
  switch (key) {
    case "status":
      return <TaskStatusTag status={task.status} />
    case "name":
      return <span className="block max-w-72 wrap-break-word whitespace-normal">{task.name}</span>
    default:
      return task[key]
  }
}

export const TaskTable: FC<TaskTableProps> = (props) => {
  const { requestId, rows, loading, failed, onRetry, onAction, onDeleted } = props
  const columnSettingsRef = useRef<HTMLButtonElement>(null)
  const [storedKeys, setStoredKeys] = useLocalStorageState<unknown>(
    "react-admin.example.visible-columns",
    { defaultValue: allColumnKeys },
  )
  // 浏览器存储可能包含任意值，按当前字段定义读取。
  const visibleKeys = new Set<TaskColumnKey>(
    Array.isArray(storedKeys)
      ? allColumnKeys.filter((key) => storedKeys.includes(key))
      : allColumnKeys,
  )
  const { selected, allSelected, partiallySelected, isSelected, toggle, toggleAll, clearAll } =
    useSelections(rows.map((row) => row.id))
  useEffect(() => clearAll(), [requestId, clearAll])
  const visibleColumns = taskColumns.filter(({ key }) => visibleKeys.has(key))

  const changeColumn = (key: TaskColumnKey, visible: boolean) => {
    const next = new Set(visibleKeys)
    if (visible) next.add(key)
    else next.delete(key)
    setStoredKeys([...next])
  }

  return (
    <div className="min-w-0">
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-3 px-4 py-2">
        <h2 className="font-semibold">任务列表</h2>
        <div className="ml-auto flex items-center gap-3">
          {selected.length > 0 && (
            <span role="status" className="text-sm text-muted-foreground">
              已选 {selected.length} 条
            </span>
          )}
          <TaskColumnSettings
            visibleKeys={visibleKeys}
            onColumnChange={changeColumn}
            onAllColumnsChange={(visible) => setStoredKeys(visible ? allColumnKeys : [])}
            triggerRef={columnSettingsRef}
          />
        </div>
      </div>

      <Table
        aria-label="任务列表"
        aria-busy={loading}
        className={cn(
          visibleColumns.length === 0 &&
            "[&>*>tr>:first-child]:w-auto [&>*>tr>:first-child]:text-left",
        )}
        containerProps={{
          role: "region",
          "aria-label": "任务表格滚动区域",
          tabIndex: 0,
          className:
            "border-x-0 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
        }}
      >
        <TableHeader className="bg-muted">
          <TableRow className="hover:bg-muted">
            <TableHead scope="col" className={cn(leftColumnClass, "bg-muted")}>
              <Checkbox
                aria-label="选择当前页全部任务"
                checked={partiallySelected ? "indeterminate" : allSelected}
                disabled={loading || rows.length === 0}
                onCheckedChange={toggleAll}
              />
            </TableHead>
            {visibleColumns.map(({ key, label, widthClassName }) => (
              <TableHead
                key={key}
                scope="col"
                className={cn("px-3 font-normal text-muted-foreground", widthClassName)}
              >
                {label}
              </TableHead>
            ))}
            <TableHead
              scope="col"
              className={cn(
                rightColumnClass,
                "bg-muted text-center font-normal text-muted-foreground",
              )}
            >
              操作
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => {
            const rowSelected = isSelected(row.id)
            return (
              <TableRow
                key={row.id}
                data-state={rowSelected ? "selected" : undefined}
                className="group"
              >
                <TableCell className={cn(leftColumnClass, fixedCellClass)}>
                  <Checkbox
                    aria-label={`选择 ${row.id}`}
                    checked={rowSelected}
                    onCheckedChange={() => toggle(row.id)}
                  />
                </TableCell>
                {visibleColumns.map(({ key }) => (
                  <TableCell
                    key={key}
                    className={cn(
                      "px-3",
                      (key === "id" || key === "createdDate" || key === "dueDate") &&
                        "text-muted-foreground tabular-nums",
                    )}
                  >
                    {renderTaskValue(row, key)}
                  </TableCell>
                ))}
                <TableCell className={cn(rightColumnClass, fixedCellClass)}>
                  <div className="flex items-center justify-center gap-1">
                    <Button
                      type="button"
                      variant="link"
                      size="sm"
                      className="px-1.5 font-normal"
                      aria-label={`查看 ${row.id}`}
                      onClick={(event) =>
                        onAction({ mode: "view", task: row }, event.currentTarget)
                      }
                    >
                      查看
                    </Button>
                    <Button
                      type="button"
                      variant="link"
                      size="sm"
                      className="px-1.5 font-normal"
                      aria-label={`编辑 ${row.id}`}
                      onClick={(event) =>
                        onAction({ mode: "edit", task: row }, event.currentTarget)
                      }
                    >
                      编辑
                    </Button>
                    <DeleteTaskButton
                      taskId={row.id}
                      onSuccess={onDeleted}
                      onDeletedFocus={() =>
                        columnSettingsRef.current?.focus({ preventScroll: true })
                      }
                    />
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>

      <TaskTableFeedback
        loading={loading}
        failed={failed}
        empty={rows.length === 0}
        onRetry={onRetry}
      />
    </div>
  )
}
