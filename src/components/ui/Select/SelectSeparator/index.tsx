import type { ComponentProps } from "react"
import { Select as SelectPrimitive } from "radix-ui"
import { cn } from "@/utils/lib/cn"

export type SelectSeparatorProps = ComponentProps<typeof SelectPrimitive.Separator>

export function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}
