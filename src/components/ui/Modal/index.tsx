import type { ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

export type ModalProps = ComponentProps<typeof DialogPrimitive.Root>

export function Modal({ ...props }: ModalProps) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}
