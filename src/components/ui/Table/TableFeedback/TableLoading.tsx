import type { FC } from "react"
import { Spin } from "../../Spin"
import type { TableLoadingProps } from "../types"

export const TableLoading: FC<TableLoadingProps> = (props) => {
  const { text = "正在加载数据…" } = props

  return (
    <div
      role="status"
      className="flex min-h-64 items-center justify-center gap-2 text-sm text-muted-foreground"
    >
      <Spin aria-hidden /> {text}
    </div>
  )
}
