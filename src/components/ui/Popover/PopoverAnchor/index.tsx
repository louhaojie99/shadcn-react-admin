import type { FC, ComponentProps } from "react"
import { Popover as PopoverPrimitive } from "radix-ui"

export type PopoverAnchorProps = ComponentProps<typeof PopoverPrimitive.Anchor>

export const PopoverAnchor: FC<PopoverAnchorProps> = (props) => {
  return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />
}
