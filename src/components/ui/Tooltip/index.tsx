import type { ComponentProps, FC, ReactElement, ReactNode } from "react"
import { Tooltip as TooltipPrimitive } from "radix-ui"
import { cn } from "@/utils/cn"

export type TooltipProviderProps = ComponentProps<typeof TooltipPrimitive.Provider>

export const TooltipProvider: FC<TooltipProviderProps> = (props) => {
  return <TooltipPrimitive.Provider {...props} />
}

export interface TooltipProps extends Omit<
  ComponentProps<typeof TooltipPrimitive.Content>,
  "content" | "children"
> {
  /** 触发提示的元素。 */
  children: ReactElement
  /** 气泡展示内容。 */
  content: ReactNode
  /** 是否启用提示。 */
  enabled?: boolean
}

export const Tooltip: FC<TooltipProps> = (props) => {
  const { children, content, enabled = true, className, sideOffset = 8, ...restProps } = props

  if (!enabled) return children

  return (
    <TooltipPrimitive.Root>
      <TooltipPrimitive.Trigger asChild>{children}</TooltipPrimitive.Trigger>
      <TooltipPrimitive.Portal>
        <TooltipPrimitive.Content
          data-slot="tooltip-content"
          sideOffset={sideOffset}
          collisionPadding={8}
          className={cn(
            "z-60 max-w-60 rounded-md bg-foreground px-3 py-1.5 text-xs leading-5 wrap-break-word text-background shadow-sm",
            className,
          )}
          {...restProps}
        >
          {content}
          <TooltipPrimitive.Arrow className="fill-foreground" aria-hidden="true" />
        </TooltipPrimitive.Content>
      </TooltipPrimitive.Portal>
    </TooltipPrimitive.Root>
  )
}
