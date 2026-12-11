import type { FC, ComponentProps } from "react"
import { Popover as PopoverPrimitive } from "radix-ui"
import { cn } from "@/utils/cn"

export interface PopoverContentProps extends ComponentProps<typeof PopoverPrimitive.Content> {
  /** 是否显示指向触发元素的箭头。 */
  showArrow?: boolean
}

export const PopoverContent: FC<PopoverContentProps> = (props) => {
  const {
    className,
    children,
    align = "center",
    sideOffset = 8,
    showArrow = true,
    ...restProps
  } = props

  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        data-slot="popover-content"
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
          className,
        )}
        {...restProps}
      >
        {children}
        {showArrow && (
          <PopoverPrimitive.Arrow
            width={14}
            height={7}
            className="fill-popover stroke-border stroke-1"
          />
        )}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  )
}
