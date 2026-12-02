import type { ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { cn } from "@/utils/lib/cn"

export type ModalTitleProps = ComponentProps<typeof DialogPrimitive.Title>

export function ModalTitle({ className, ...props }: ModalTitleProps) {
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-semibold", className)}
      {...props}
    />
  )
}
