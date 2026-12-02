import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type TableCaptionProps = ComponentProps<"caption">

export function TableCaption({ className, ...props }: TableCaptionProps) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}
