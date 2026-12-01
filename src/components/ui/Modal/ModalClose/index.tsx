import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

export type ModalCloseProps = React.ComponentProps<typeof DialogPrimitive.Close>

export function ModalClose({ ...props }: ModalCloseProps) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}
