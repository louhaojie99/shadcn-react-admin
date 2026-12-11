import type { FC, ComponentProps } from "react"
import { Slot } from "radix-ui"
import { cn } from "@/utils/cn"

export interface SkeletonProps extends ComponentProps<"div"> {
  /** 使用子元素作为骨架屏的根节点。 */
  asChild?: boolean
}

export const Skeleton: FC<SkeletonProps> = (props) => {
  const { asChild = false, className, ...restProps } = props
  const Root = asChild ? Slot.Root : "div"

  return (
    <Root
      aria-hidden
      className={cn(
        "h-4 animate-pulse rounded-md bg-secondary motion-reduce:animate-none",
        className,
      )}
      {...restProps}
    />
  )
}
