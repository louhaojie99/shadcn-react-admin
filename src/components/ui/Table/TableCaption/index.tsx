import type { FC } from "react"
import { cn } from "@/utils/cn"
import type { TableCaptionProps } from "../types"

export type { TableCaptionProps } from "../types"

export const TableCaption: FC<TableCaptionProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...restProps}
    />
  )
}
