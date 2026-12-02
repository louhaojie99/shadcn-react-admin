import type { ComponentProps } from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"
import { cn } from "@/utils/lib/cn"

export type RadioGroupProps = ComponentProps<typeof RadioGroupPrimitive.Root>

export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  )
}
