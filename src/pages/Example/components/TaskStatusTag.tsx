import type { FC } from "react"
import { Badge } from "@/components/ui"
import type { ExampleTaskStatus } from "@/services/types"
import { taskStatusLabels } from "../helper"

export type TaskStatusTagProps = {
  /** 任务状态。 */
  status: ExampleTaskStatus
}

const statusClassNames: Record<ExampleTaskStatus, string> = {
  pending: "bg-warning/16 text-warning",
  "in-progress": "bg-primary/12 text-primary-emphasis",
  completed: "bg-success/14 text-success",
}

export const TaskStatusTag: FC<TaskStatusTagProps> = (props) => {
  const { status } = props

  return (
    <Badge variant="ghost" className={`${statusClassNames[status]} font-normal`}>
      {taskStatusLabels[status]}
    </Badge>
  )
}
