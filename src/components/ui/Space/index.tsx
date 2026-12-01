import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type SpaceProps = ComponentProps<"div"> & {
  direction?: "horizontal" | "vertical"
  size?: number
  wrap?: boolean
}
export function Space({
  direction = "horizontal",
  size = 8,
  wrap = false,
  style,
  className,
  ...props
}: SpaceProps) {
  return (
    <div
      className={cn(
        "inline-flex",
        direction === "vertical" ? "flex-col" : "items-center",
        wrap && "flex-wrap",
        className,
      )}
      style={{ gap: size, ...style }}
      {...props}
    />
  )
}
