import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type SpaceProps = ComponentProps<"div"> & {
  /** 子元素排列方向。 */
  direction?: "horizontal" | "vertical"
  /** 子元素间距，单位为像素。 */
  size?: number
  /** 空间不足时是否换行。 */
  wrap?: boolean
}

export const Space: FC<SpaceProps> = (props) => {
  const { direction = "horizontal", size = 8, wrap = false, style, className, ...restProps } = props

  return (
    <div
      className={cn(
        "inline-flex",
        direction === "vertical" ? "flex-col" : "items-center",
        wrap && "flex-wrap",
        className,
      )}
      style={{ gap: size, ...style }}
      {...restProps}
    />
  )
}
