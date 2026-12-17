import type { FC } from "react"
import { cn } from "@/utils/cn"
import type { TableRowProps } from "../types"

export type { TableRowProps } from "../types"

export const TableRow: FC<TableRowProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <tr
      data-slot="table-row"
      className={cn(
        "border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
        className,
      )}
      {...restProps}
    />
  )
}
