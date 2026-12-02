import type { FC, ComponentProps } from "react"
import { Select as SelectPrimitive } from "radix-ui"
import { cn } from "@/utils/lib/cn"

export type SelectLabelProps = ComponentProps<typeof SelectPrimitive.Label>

export const SelectLabel: FC<SelectLabelProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn("px-2 py-1.5 text-xs text-muted-foreground", className)}
      {...restProps}
    />
  )
}
