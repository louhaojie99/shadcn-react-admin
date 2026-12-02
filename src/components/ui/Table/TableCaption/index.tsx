import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type TableCaptionProps = ComponentProps<"caption">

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
