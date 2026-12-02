import type { FC, ComponentProps } from "react"
import { Select as SelectPrimitive } from "radix-ui"
import { cn } from "@/utils/lib/cn"
import { ChevronUpIcon } from "lucide-react"

export type SelectScrollUpButtonProps = ComponentProps<typeof SelectPrimitive.ScrollUpButton>

export const SelectScrollUpButton: FC<SelectScrollUpButtonProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn("flex cursor-default items-center justify-center py-1", className)}
      {...restProps}
    >
      <ChevronUpIcon className="size-4" />
    </SelectPrimitive.ScrollUpButton>
  )
}
