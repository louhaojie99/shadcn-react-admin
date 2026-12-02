import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type PopoverHeaderProps = ComponentProps<"div">

export function PopoverHeader({ className, ...props }: PopoverHeaderProps) {
  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-1 text-sm", className)}
      {...props}
    />
  )
}
