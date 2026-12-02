import type { FC, ComponentProps } from "react"
import { Select as SelectPrimitive } from "radix-ui"

export type SelectProps = ComponentProps<typeof SelectPrimitive.Root>

export const Select: FC<SelectProps> = (props) => {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}
