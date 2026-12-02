import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type ModalHeaderProps = ComponentProps<"div">

export const ModalHeader: FC<ModalHeaderProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...restProps}
    />
  )
}
