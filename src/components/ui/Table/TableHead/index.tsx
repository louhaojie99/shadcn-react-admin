import type { FC } from "react"
import { cn } from "@/utils/cn"
import type { TableHeadProps } from "../types"

export type { TableHeadProps } from "../types"

export const TableHead: FC<TableHeadProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground has-[[role=checkbox]]:pr-0 *:[[role=checkbox]]:translate-y-0.5",
        className,
      )}
      {...restProps}
    />
  )
}
