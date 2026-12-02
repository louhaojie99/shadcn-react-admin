import type { FC, ComponentProps } from "react"
import { Select as SelectPrimitive } from "radix-ui"
import { cn } from "@/utils/lib/cn"

export type SelectSeparatorProps = ComponentProps<typeof SelectPrimitive.Separator>

export const SelectSeparator: FC<SelectSeparatorProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn("pointer-events-none -mx-1 my-1 h-px bg-border", className)}
      {...restProps}
    />
  )
}
