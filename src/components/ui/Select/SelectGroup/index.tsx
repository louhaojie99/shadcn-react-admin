import type { FC, ComponentProps } from "react"
import { Select as SelectPrimitive } from "radix-ui"

export type SelectGroupProps = ComponentProps<typeof SelectPrimitive.Group>

export const SelectGroup: FC<SelectGroupProps> = (props) => {
  return <SelectPrimitive.Group data-slot="select-group" {...props} />
}
