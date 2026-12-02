import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type PopoverDescriptionProps = ComponentProps<"p">

export const PopoverDescription: FC<PopoverDescriptionProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <p
      data-slot="popover-description"
      className={cn("text-muted-foreground", className)}
      {...restProps}
    />
  )
}
