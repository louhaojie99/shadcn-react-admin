import type { FC, ComponentProps } from "react"
import { Select as SelectPrimitive } from "radix-ui"

export type SelectValueProps = ComponentProps<typeof SelectPrimitive.Value>

export const SelectValue: FC<SelectValueProps> = (props) => {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}
