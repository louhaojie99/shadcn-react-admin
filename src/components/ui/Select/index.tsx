import * as React from "react"
import { Select as SelectPrimitive } from "radix-ui"

export type SelectProps = React.ComponentProps<typeof SelectPrimitive.Root>

export function Select({ ...props }: SelectProps) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}
