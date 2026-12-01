import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"
export type SkeletonProps = ComponentProps<"div">
export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "h-4 animate-pulse rounded-md bg-secondary motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  )
}
