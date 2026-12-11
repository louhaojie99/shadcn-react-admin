import { useId, type FC, type Ref } from "react"
import { Columns3 } from "lucide-react"
import {
  Button,
  Checkbox,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui"
import { taskColumns, type TaskColumnKey } from "../taskColumns"

export type TaskColumnSettingsProps = {
  /** 当前显示的字段。 */
  visibleKeys: ReadonlySet<TaskColumnKey>
  /** 设置指定字段的显示状态。 */
  onColumnChange: (key: TaskColumnKey, visible: boolean) => void
  /** 设置全部字段的显示状态。 */
  onAllColumnsChange: (visible: boolean) => void
  /** 列设置按钮引用，用于列表刷新后的焦点恢复。 */
  triggerRef: Ref<HTMLButtonElement>
}

export const TaskColumnSettings: FC<TaskColumnSettingsProps> = (props) => {
  const { visibleKeys, onColumnChange, onAllColumnsChange, triggerRef } = props
  const id = useId()
  const allVisible = visibleKeys.size === taskColumns.length
  const someVisible = visibleKeys.size > 0 && !allVisible

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button ref={triggerRef} type="button" size="sm" variant="outline" className="font-normal">
          <Columns3 aria-hidden /> 列设置
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-labelledby={`${id}-title`}
        className="grid max-h-(--radix-popover-content-available-height) w-56 max-w-[calc(100vw-1.5rem)] grid-rows-[auto_auto_minmax(0,1fr)] p-0"
        collisionPadding={12}
        showArrow={false}
      >
        <div className="flex items-center justify-between gap-2 border-b px-3 py-2.5 text-sm">
          <PopoverTitle id={`${id}-title`}>显示字段</PopoverTitle>
          <span className="text-xs text-muted-foreground tabular-nums">
            {visibleKeys.size}/{taskColumns.length}
          </span>
        </div>
        <div className="border-b px-2 py-1">
          <label
            htmlFor={`${id}-all`}
            className="mb-0 flex min-h-9 cursor-pointer items-center gap-2 rounded px-2 text-sm font-normal hover:bg-muted"
          >
            <Checkbox
              id={`${id}-all`}
              checked={someVisible ? "indeterminate" : allVisible}
              onCheckedChange={(checked) => onAllColumnsChange(checked === true)}
            />
            全选字段
          </label>
        </div>
        <div className="max-h-80 min-h-0 overflow-y-auto p-2">
          {taskColumns.map(({ key, label }) => (
            <label
              key={key}
              htmlFor={`${id}-${key}`}
              className="mb-0 flex min-h-8 cursor-pointer items-center gap-2 rounded px-2 text-sm font-normal hover:bg-muted"
            >
              <Checkbox
                id={`${id}-${key}`}
                checked={visibleKeys.has(key)}
                onCheckedChange={(checked) => onColumnChange(key, checked === true)}
              />
              {label}
            </label>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}
