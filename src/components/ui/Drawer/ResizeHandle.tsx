import type { ComponentProps, FC } from "react"
import { cn } from "@/utils/cn"

export interface ResizeHandleProps extends Pick<
  ComponentProps<"div">,
  | "aria-controls"
  | "aria-valuemin"
  | "aria-valuemax"
  | "aria-valuenow"
  | "onPointerDown"
  | "onPointerMove"
  | "onLostPointerCapture"
  | "onKeyDown"
> {
  /** 抽屉出现的位置。 */
  side: "left" | "right"
  /** 是否正在拖拽手柄。 */
  "data-resizing": boolean
}

export const ResizeHandle: FC<ResizeHandleProps> = (props) => {
  const { side, ...restProps } = props

  return (
    <div
      role="separator"
      aria-label="调整抽屉宽度"
      aria-orientation="vertical"
      tabIndex={0}
      className={cn(
        "group absolute inset-y-0 z-10 flex w-3 touch-none cursor-col-resize select-none items-center justify-center hover:bg-primary/8 focus-visible:bg-primary/8 focus-visible:-outline-offset-2 data-[resizing=true]:bg-primary/8 motion-safe:transition-colors motion-safe:duration-150",
        side === "left" ? "right-0 border-r" : "left-0 border-l",
      )}
      {...restProps}
    >
      <span className="h-10 w-0.5 shrink-0 rounded-full bg-border group-hover:bg-primary group-focus-visible:bg-primary group-data-[resizing=true]:bg-primary motion-safe:transition-colors motion-safe:duration-150" />
    </div>
  )
}
