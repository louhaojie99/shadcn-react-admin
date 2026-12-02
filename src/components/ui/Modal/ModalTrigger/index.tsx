import type { FC, ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

export type ModalTriggerProps = ComponentProps<typeof DialogPrimitive.Trigger>

export const ModalTrigger: FC<ModalTriggerProps> = (props) => {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}
