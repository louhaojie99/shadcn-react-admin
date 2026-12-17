import { useId, useState, type FC, type Ref } from "react"
import { Columns3 } from "lucide-react"
import type { Table } from "@tanstack/react-table"
import { Button, Checkbox, Drawer, Segmented } from "@/components/ui"
import type { ExampleTask } from "@/services/types"
import { taskColumns } from "../taskColumns"

export type TaskColumnSettingsProps = {
  /** 管理列设置的任务表格实例。 */
  table: Table<ExampleTask>
  /** 列设置按钮引用，用于列表刷新后的焦点恢复。 */
  triggerRef: Ref<HTMLButtonElement>
}

const pinOptions = [
  { value: "left", label: "左侧" },
  { value: "none", label: "不固定" },
  { value: "right", label: "右侧" },
]

export const TaskColumnSettings: FC<TaskColumnSettingsProps> = (props) => {
  const { table, triggerRef } = props
  const [open, setOpen] = useState(false)
  const id = useId()
  const visibleCount = table.getVisibleLeafColumns().filter((column) => column.getCanHide()).length
  const allVisible = visibleCount === taskColumns.length
  const someVisible = visibleCount > 0 && !allVisible

  const restoreLayout = () => {
    table.toggleAllColumnsVisible(true)
    table.resetColumnSizing(true)
    table.resetColumnPinning(true)
  }

  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
      title="列设置"
      description="勾选显示的字段，点击选项调整固定位置。设置即时生效。"
      resizable
      className="gap-0 p-0"
      paneClassName="overflow-hidden [&>p]:px-4 [&>p]:pb-4 sm:[&>p]:px-6"
      headerClassName="shrink-0 px-4 pt-4 pb-2 sm:px-6 sm:pt-5"
      trigger={
        <Button ref={triggerRef} type="button" size="sm" variant="outline" className="font-normal">
          <Columns3 aria-hidden /> 列设置
        </Button>
      }
    >
      <section aria-label="显示字段" className="flex min-h-0 flex-1 flex-col border-t">
        <div className="flex shrink-0 items-center justify-between gap-3 bg-muted/40 px-4 py-2.5 sm:px-6">
          <label
            htmlFor={`${id}-all`}
            className="mb-0 flex min-h-8 cursor-pointer items-center gap-2.5 text-sm font-medium"
          >
            <Checkbox
              id={`${id}-all`}
              checked={someVisible ? "indeterminate" : allVisible}
              onCheckedChange={(checked) => table.toggleAllColumnsVisible(checked === true)}
            />
            全选字段
          </label>
          <span className="text-xs text-muted-foreground tabular-nums">
            已显示 {visibleCount}/{taskColumns.length}
          </span>
        </div>
        <ul className="min-h-0 flex-1 divide-y overflow-y-auto px-4 sm:px-6">
          {taskColumns.map(({ key, label }) => {
            const column = table.getColumn(key)
            if (!column) return null

            const visible = column.getIsVisible()

            return (
              <li
                key={key}
                className="flex min-h-13 flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2 text-sm"
              >
                <label
                  htmlFor={`${id}-${key}`}
                  className="mb-0 flex min-h-8 cursor-pointer items-center gap-2.5 font-normal has-data-[state=unchecked]:text-muted-foreground"
                >
                  <Checkbox
                    id={`${id}-${key}`}
                    checked={visible}
                    onCheckedChange={(checked) => column.toggleVisibility(checked === true)}
                  />
                  {label}
                </label>
                <Segmented
                  aria-label={`${label}固定位置`}
                  className="[&>button]:px-2 [&>button]:text-xs [&>button]:focus-visible:outline-offset-0"
                  disabled={!visible}
                  options={pinOptions}
                  value={column.getIsPinned() || "none"}
                  onValueChange={(value) =>
                    column.pin(value === "left" || value === "right" ? value : false)
                  }
                />
              </li>
            )
          })}
        </ul>
      </section>
      <footer className="flex shrink-0 flex-wrap items-center gap-2 border-t bg-background px-4 py-3 sm:px-6 sm:py-4">
        <Button
          type="button"
          variant="ghost"
          className="min-w-28 bg-border/55 text-foreground hover:bg-border/80"
          onClick={restoreLayout}
        >
          恢复默认
        </Button>
        <Button
          type="button"
          variant="secondary"
          className="min-w-28"
          onClick={() => setOpen(false)}
        >
          完成设置
        </Button>
      </footer>
    </Drawer>
  )
}
