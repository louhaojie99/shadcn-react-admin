import type { FC, ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

export type ModalCloseProps = ComponentProps<typeof DialogPrimitive.Close>

export const ModalClose: FC<ModalCloseProps> = (props) => {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />
}
