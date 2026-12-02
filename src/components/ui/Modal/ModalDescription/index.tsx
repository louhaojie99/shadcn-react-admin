import type { ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { cn } from "@/utils/lib/cn"

export type ModalDescriptionProps = ComponentProps<typeof DialogPrimitive.Description>

export function ModalDescription({ className, ...props }: ModalDescriptionProps) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}
