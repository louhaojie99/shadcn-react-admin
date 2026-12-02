import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type PopoverTitleProps = ComponentProps<"h2">

export const PopoverTitle: FC<PopoverTitleProps> = (props) => {
  const { className, ...restProps } = props

  return <div data-slot="popover-title" className={cn("font-medium", className)} {...restProps} />
}
