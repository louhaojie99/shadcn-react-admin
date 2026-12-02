import type { FC, ComponentProps } from "react"
import { Select as SelectPrimitive } from "radix-ui"
import { cn } from "@/utils/lib/cn"
import { ChevronDownIcon } from "lucide-react"

export type SelectScrollDownButtonProps = ComponentProps<typeof SelectPrimitive.ScrollDownButton>

export const SelectScrollDownButton: FC<SelectScrollDownButtonProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn("flex cursor-default items-center justify-center py-1", className)}
      {...restProps}
    >
      <ChevronDownIcon className="size-4" />
    </SelectPrimitive.ScrollDownButton>
  )
}
