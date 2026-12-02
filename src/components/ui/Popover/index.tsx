import type { FC, ComponentProps } from "react"
import { Popover as PopoverPrimitive } from "radix-ui"

export type PopoverProps = ComponentProps<typeof PopoverPrimitive.Root>

export const Popover: FC<PopoverProps> = (props) => {
  return <PopoverPrimitive.Root data-slot="popover" {...props} />
}
