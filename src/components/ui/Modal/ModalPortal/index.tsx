import type { FC, ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

export type ModalPortalProps = ComponentProps<typeof DialogPrimitive.Portal>

export const ModalPortal: FC<ModalPortalProps> = (props) => {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />
}
