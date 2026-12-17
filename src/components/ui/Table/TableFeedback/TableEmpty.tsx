import type { FC } from "react"
import { Inbox } from "lucide-react"
import type { TableEmptyProps } from "../types"

export const TableEmpty: FC<TableEmptyProps> = (props) => {
  const { text = "暂无数据", description } = props

  return (
    <div
      role="status"
      className="flex min-h-64 flex-col items-center justify-center gap-2 px-4 text-center text-sm text-muted-foreground"
    >
      <Inbox className="size-9" aria-hidden />
      <p className="font-medium text-foreground">{text}</p>
      {description != null && <p>{description}</p>}
    </div>
  )
}
