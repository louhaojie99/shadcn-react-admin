import type { FC, ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

export type ModalProps = ComponentProps<typeof DialogPrimitive.Root>

export const Modal: FC<ModalProps> = (props) => {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />
}
