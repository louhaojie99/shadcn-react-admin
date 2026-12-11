import type { FC } from "react"
import { Inbox } from "lucide-react"
import { Button, Spin } from "@/components/ui"

export interface TaskTableFeedbackProps {
  /** 是否正在请求任务。 */
  loading: boolean
  /** 请求是否失败。 */
  failed: boolean
  /** 当前页是否没有任务。 */
  empty: boolean
  /** 重试当前列表请求。 */
  onRetry: () => void
}

export const TaskTableFeedback: FC<TaskTableFeedbackProps> = (props) => {
  const { loading, failed, empty, onRetry } = props

  if (loading) {
    return (
      <div
        role="status"
        className="flex min-h-64 items-center justify-center gap-2 text-sm text-muted-foreground"
      >
        <Spin aria-hidden /> 正在加载任务...
      </div>
    )
  }

  if (failed) {
    return (
      <div
        role="alert"
        className="flex min-h-64 flex-col items-center justify-center gap-3 px-4 text-center text-sm text-muted-foreground"
      >
        <p>任务列表加载失败，请重试。</p>
        <Button variant="outline" onClick={onRetry}>
          重新加载
        </Button>
      </div>
    )
  }

  if (!empty) return null

  return (
    <div
      role="status"
      className="flex min-h-64 flex-col items-center justify-center gap-2 px-4 text-center text-sm text-muted-foreground"
    >
      <Inbox className="size-9" aria-hidden />
      <p className="font-medium text-foreground">暂无任务</p>
      <p>试试调整筛选条件后重新查询。</p>
    </div>
  )
}
