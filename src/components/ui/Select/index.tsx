import type { ComponentProps } from "react"
import { Select as SelectPrimitive } from "radix-ui"

export type SelectProps = ComponentProps<typeof SelectPrimitive.Root>

export function Select({ ...props }: SelectProps) {
  return <SelectPrimitive.Root data-slot="select" {...props} />
}
