import type { FC, ComponentProps } from "react"
import { Popover as PopoverPrimitive } from "radix-ui"

export type PopoverTriggerProps = ComponentProps<typeof PopoverPrimitive.Trigger>

export const PopoverTrigger: FC<PopoverTriggerProps> = (props) => {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}
