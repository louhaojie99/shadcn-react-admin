import type { ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

export type ModalTriggerProps = ComponentProps<typeof DialogPrimitive.Trigger>

export function ModalTrigger({ ...props }: ModalTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}
