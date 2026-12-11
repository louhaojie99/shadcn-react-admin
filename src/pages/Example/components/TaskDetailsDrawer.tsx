import type { FC } from "react"
import { Drawer } from "@/components/ui"
import type { ExampleTask } from "@/services/types"
import { taskColumns } from "../taskColumns"
import { TaskStatusTag } from "./TaskStatusTag"

export type TaskDetailsDrawerProps = {
  /** 要查看的任务。 */
  task: ExampleTask
  /** 关闭详情抽屉。 */
  onClose: () => void
  /** 关闭后恢复焦点。 */
  onCloseAutoFocus: (event: Event) => void
}

export const TaskDetailsDrawer: FC<TaskDetailsDrawerProps> = (props) => {
  const { task, onClose, onCloseAutoFocus } = props

  return (
    <Drawer
      open
      side="right"
      resizable
      title="任务详情"
      description={task.name}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      onCloseAutoFocus={onCloseAutoFocus}
    >
      <dl className="grid divide-y border-y text-sm">
        {taskColumns.map(({ key, label }) => (
          <div key={key} className="grid grid-cols-[5rem_minmax(0,1fr)] items-baseline gap-3 py-3">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="wrap-break-word">
              {key === "status" ? <TaskStatusTag status={task.status} /> : task[key]}
            </dd>
          </div>
        ))}
      </dl>
    </Drawer>
  )
}
