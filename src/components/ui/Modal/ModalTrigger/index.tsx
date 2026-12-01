import * as React from "react"
import { Dialog as DialogPrimitive } from "radix-ui"

export type ModalTriggerProps = React.ComponentProps<typeof DialogPrimitive.Trigger>

export function ModalTrigger({ ...props }: ModalTriggerProps) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />
}
