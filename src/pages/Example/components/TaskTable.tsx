import { useRef, useState, type FC } from "react"
import { Inbox } from "lucide-react"
import {
  Button,
  Checkbox,
  Spin,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui"
import type { ExampleTask } from "@/services/types"
import { useLocalStorageState } from "@/hooks/ahooks"
import { cn } from "@/utils/cn"
import { taskColumns, type TaskColumnKey } from "../taskColumns"
import type { TaskAction } from "../types"
import { DeleteTaskButton } from "./DeleteTaskButton"
import { TaskColumnSettings } from "./TaskColumnSettings"
import { TaskStatusTag } from "./TaskStatusTag"

export type TaskTableProps = {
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

export const TaskTable: FC<TaskTableProps> = (props) => {
  const { rows, loading, failed, onRetry, onAction, onDeleted } = props
  const columnSettingsRef = useRef<HTMLButtonElement>(null)
  const [storedKeys, setStoredKeys] = useLocalStorageState<unknown>(
    "react-admin.example.visible-columns",
    { defaultValue: allColumnKeys },
  )
  // 以当前字段定义校验浏览器中的历史配置，忽略旧字段或无效存储值。
  const visibleKeys = new Set<TaskColumnKey>(
    Array.isArray(storedKeys)
      ? allColumnKeys.filter((key) => storedKeys.includes(key))
      : allColumnKeys,
  )
  const [selection, setSelection] = useState<{ rows: readonly ExampleTask[]; ids: string[] }>({
    rows,
    ids: [],
  })

  // 行选中仅针对当前查询结果，翻页或重新加载后自动清空。
  const selectedIds = selection.rows === rows ? selection.ids : []
  const allSelected = rows.length > 0 && selectedIds.length === rows.length
  const someSelected = selectedIds.length > 0 && !allSelected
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
          {selectedIds.length > 0 && (
            <span role="status" className="text-sm text-muted-foreground">
              已选 {selectedIds.length} 条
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
                checked={someSelected ? "indeterminate" : allSelected}
                disabled={loading || rows.length === 0}
                onCheckedChange={(checked) =>
                  setSelection({ rows, ids: checked === true ? rows.map((row) => row.id) : [] })
                }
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
            const selected = selectedIds.includes(row.id)
            return (
              <TableRow
                key={row.id}
                data-state={selected ? "selected" : undefined}
                className="group"
              >
                <TableCell className={cn(leftColumnClass, fixedCellClass)}>
                  <Checkbox
                    aria-label={`选择 ${row.id}`}
                    checked={selected}
                    onCheckedChange={(checked) =>
                      setSelection({
                        rows,
                        ids:
                          checked === true
                            ? [...selectedIds, row.id]
                            : selectedIds.filter((id) => id !== row.id),
                      })
                    }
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
                    {key === "status" ? (
                      <TaskStatusTag status={row.status} />
                    ) : key === "name" ? (
                      <span className="block max-w-72 wrap-break-word whitespace-normal">
                        {row.name}
                      </span>
                    ) : (
                      row[key]
                    )}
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

      {/* 加载、错误和空数据区域在滚动容器外，窄屏也能完整看到提示。 */}
      {loading ? (
        <div
          role="status"
          className="flex min-h-64 items-center justify-center gap-2 text-sm text-muted-foreground"
        >
          <Spin aria-hidden /> 正在加载任务...
        </div>
      ) : failed ? (
        <div
          role="alert"
          className="flex min-h-64 flex-col items-center justify-center gap-3 px-4 text-center text-sm text-muted-foreground"
        >
          <p>任务列表加载失败，请重试。</p>
          <Button type="button" variant="outline" onClick={onRetry}>
            重新加载
          </Button>
        </div>
      ) : rows.length === 0 ? (
        <div
          role="status"
          className="flex min-h-64 flex-col items-center justify-center gap-2 px-4 text-center text-sm text-muted-foreground"
        >
          <Inbox className="size-9" aria-hidden />
          <p className="font-medium text-foreground">暂无任务</p>
          <p>试试调整筛选条件后重新查询。</p>
        </div>
      ) : null}
    </div>
  )
}
