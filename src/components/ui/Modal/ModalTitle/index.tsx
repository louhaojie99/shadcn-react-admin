import type { FC, ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { cn } from "@/utils/lib/cn"

export type ModalTitleProps = ComponentProps<typeof DialogPrimitive.Title>

export const ModalTitle: FC<ModalTitleProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-semibold", className)}
      {...restProps}
    />
  )
}
