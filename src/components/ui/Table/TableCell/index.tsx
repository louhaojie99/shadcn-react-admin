import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type TableCellProps = ComponentProps<"td">

export const TableCell: FC<TableCellProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <td
      data-slot="table-cell"
      className={cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className,
      )}
      {...restProps}
    />
  )
}
