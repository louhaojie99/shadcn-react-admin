import type { ComponentProps } from "react"
import { Popover as PopoverPrimitive } from "radix-ui"

export type PopoverProps = ComponentProps<typeof PopoverPrimitive.Root>

export function Popover({ ...props }: PopoverProps) {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}
