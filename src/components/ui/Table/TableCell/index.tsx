import type { FC } from "react"
import { cn } from "@/utils/cn"
import type { TableCellProps } from "../types"

export type { TableCellProps } from "../types"

export const TableCell: FC<TableCellProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap has-[[role=checkbox]]:pr-0 *:[[role=checkbox]]:translate-y-0.5",
        className,
      )}
      {...restProps}
    />
  )
}
