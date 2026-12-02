import type { ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

export type ModalCloseProps = ComponentProps<typeof DialogPrimitive.Close>

export function ModalClose({ ...props }: ModalCloseProps) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}
