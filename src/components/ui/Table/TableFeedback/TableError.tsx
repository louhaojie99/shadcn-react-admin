import type { FC } from "react"
import { Button } from "../../Button"
import type { TableErrorProps } from "../types"

export const TableError: FC<TableErrorProps> = (props) => {
  const { text = "数据加载失败，请重试。", onRetry } = props

  return (
    <div
      role="alert"
      className="flex min-h-64 flex-col items-center justify-center gap-3 px-4 text-center text-sm text-muted-foreground"
    >
      <p>{text}</p>
      {onRetry && (
        <Button type="button" variant="outline" onClick={onRetry}>
          重新加载
        </Button>
      )}
    </div>
  )
}
