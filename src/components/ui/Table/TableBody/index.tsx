import type { FC } from "react"
import { cn } from "@/utils/cn"
import type { TableBodyProps } from "../types"

export type { TableBodyProps } from "../types"

export const TableBody: FC<TableBodyProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...restProps}
    />
  )
}
