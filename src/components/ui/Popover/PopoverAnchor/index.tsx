import type { ComponentProps } from "react"
import { Popover as PopoverPrimitive } from "radix-ui"

export type PopoverAnchorProps = ComponentProps<typeof PopoverPrimitive.Anchor>

export function PopoverAnchor({ ...props }: PopoverAnchorProps) {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}
