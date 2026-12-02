import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type PopoverDescriptionProps = ComponentProps<"p">

export function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return (
    <p
      data-slot="popover-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}
