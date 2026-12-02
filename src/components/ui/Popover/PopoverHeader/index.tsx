import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type PopoverHeaderProps = ComponentProps<"div">

export const PopoverHeader: FC<PopoverHeaderProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <div
      data-slot="popover-header"
      className={cn("flex flex-col gap-1 text-sm", className)}
      {...restProps}
    />
  )
}
