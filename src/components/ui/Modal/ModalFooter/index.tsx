import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/cn"

export type ModalFooterProps = ComponentProps<"div">

export const ModalFooter: FC<ModalFooterProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...restProps}
    />
  )
}
