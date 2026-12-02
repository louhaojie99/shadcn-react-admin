import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type SkeletonProps = ComponentProps<"div">

export const Skeleton: FC<SkeletonProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <div
      aria-hidden
      className={cn(
        "h-4 animate-pulse rounded-md bg-secondary motion-reduce:animate-none",
        className,
      )}
      {...restProps}
    />
  )
}
