import type { ColumnDef } from "@tanstack/react-table"
import { Button, Checkbox } from "@/components/ui"
import type { ExampleTask } from "@/services/types"
import { cn } from "@/utils/cn"
import {
  isTaskSortField,
  taskColumnMaxWidth,
  taskColumnMinWidth,
  taskColumns,
} from "../taskColumns"
import type { TaskAction } from "../types"
import { DeleteTaskButton } from "./DeleteTaskButton"
import { TaskStatusTag } from "./TaskStatusTag"

interface TaskTableColumnOptions {
  loading: boolean
  onAction: (action: TaskAction, trigger: HTMLButtonElement) => void
  onDeleted: (taskId: string) => void
  restoreFocus: () => void
}

const selectionClass = "px-3 text-center has-[[role=checkbox]]:pr-3"
const actionsClass = "px-2"

const fieldColumns: ColumnDef<ExampleTask>[] = taskColumns.map(({ key, label, width }) => ({
  accessorKey: key,
  header: label,
  enableSorting: isTaskSortField(key),
  size: width,
  minSize: taskColumnMinWidth,
  maxSize: taskColumnMaxWidth,
  cell: ({ row }) => {
    const task = row.original
    if (key === "status") return <TaskStatusTag status={task.status} />
    if (key === "name") {
      return <span className="block wrap-break-word whitespace-normal">{task.name}</span>
    }

    return (
      <span className="block truncate" title={task[key]}>
        {task[key]}
      </span>
    )
  },
  meta: {
    label,
    headerClassName: "bg-muted ps-3 pe-4 font-normal text-muted-foreground",
    cellClassName: cn(
      "px-3",
      (key === "id" || key === "createdDate" || key === "dueDate") &&
        "text-muted-foreground tabular-nums",
    ),
  },
}))

export const createTaskTableColumns = (
  options: TaskTableColumnOptions,
): ColumnDef<ExampleTask>[] => {
  const { loading, onAction, onDeleted, restoreFocus } = options

  return [
    {
      id: "selection",
      enableHiding: false,
      enableResizing: false,
      size: 48,
      header: ({ table }) => (
        <Checkbox
          aria-label="选择当前页全部任务"
          checked={
            table.getIsSomePageRowsSelected() ? "indeterminate" : table.getIsAllPageRowsSelected()
          }
          disabled={loading || table.getRowModel().rows.length === 0}
          onCheckedChange={(checked) => table.toggleAllPageRowsSelected(checked === true)}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          aria-label={`选择 ${row.id}`}
          checked={row.getIsSelected()}
          onCheckedChange={(checked) => row.toggleSelected(checked === true)}
        />
      ),
      meta: {
        headerClassName: cn(selectionClass, "bg-muted"),
        cellClassName: selectionClass,
      },
    },
    ...fieldColumns,
    {
      id: "actions",
      enableHiding: false,
      enableResizing: false,
      size: 160,
      header: "操作",
      cell: ({ row }) => {
        const task = row.original

        return (
          <div className="flex items-center justify-center gap-1">
            <Button
              type="button"
              variant="link"
              size="sm"
              className="px-1.5 font-normal"
              aria-label={`查看 ${task.id}`}
              onClick={(event) => onAction({ mode: "view", task }, event.currentTarget)}
            >
              查看
            </Button>
            <Button
              type="button"
              variant="link"
              size="sm"
              className="px-1.5 font-normal"
              aria-label={`编辑 ${task.id}`}
              onClick={(event) => onAction({ mode: "edit", task }, event.currentTarget)}
            >
              编辑
            </Button>
            <DeleteTaskButton
              taskId={task.id}
              onSuccess={() => onDeleted(task.id)}
              onDeletedFocus={restoreFocus}
            />
          </div>
        )
      },
      meta: {
        headerClassName: cn(actionsClass, "bg-muted text-center font-normal text-muted-foreground"),
        cellClassName: actionsClass,
      },
    },
  ]
}
