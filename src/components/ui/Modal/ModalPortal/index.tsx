import type { ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

export type ModalPortalProps = ComponentProps<typeof DialogPrimitive.Portal>

export function ModalPortal({ ...props }: ModalPortalProps) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}
