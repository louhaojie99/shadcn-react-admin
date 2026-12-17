import type { FC } from "react"
import { cn } from "@/utils/cn"
import type { TableFooterProps } from "../types"

export type { TableFooterProps } from "../types"

export const TableFooter: FC<TableFooterProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className)}
      {...restProps}
    />
  )
}
