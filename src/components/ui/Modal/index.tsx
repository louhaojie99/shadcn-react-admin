import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

export type ModalProps = React.ComponentProps<typeof DialogPrimitive.Root>

export function Modal({ ...props }: ModalProps) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}
