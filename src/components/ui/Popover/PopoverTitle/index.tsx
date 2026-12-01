import * as React from "react"
import { cn } from "@/utils/lib/cn"

export type PopoverTitleProps = React.ComponentProps<"h2">

export function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return <div data-slot="popover-title" className={cn("font-medium", className)} {...props} />
}
