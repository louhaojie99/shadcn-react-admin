import * as React from "react"
import { cn } from "@/utils/lib/cn"

export type TableFooterProps = React.ComponentProps<"tfoot">

export function TableFooter({ className, ...props }: TableFooterProps) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn("border-t bg-muted/50 font-medium [&>tr]:last:border-b-0", className)}
      {...props}
    />
  )
}
