import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"

export type SelectValueProps = React.ComponentProps<typeof SelectPrimitive.Value>

export function SelectValue({ ...props }: SelectValueProps) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />
}
