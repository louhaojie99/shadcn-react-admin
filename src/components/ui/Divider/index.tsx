import { Separator } from "radix-ui"
import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type DividerProps = ComponentProps<typeof Separator.Root>
export function Divider({ className, orientation = "horizontal", ...props }: DividerProps) {
  return (
    <Separator.Root
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:min-h-4 data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
        className,
      )}
      {...props}
    />
  )
}
