import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type TableBodyProps = ComponentProps<"tbody">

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
