import type { FC, ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { cn } from "@/utils/lib/cn"

export type ModalOverlayProps = ComponentProps<typeof DialogPrimitive.Overlay>

export const ModalOverlay: FC<ModalOverlayProps> = (props) => {
  const { className, ...restProps } = props

  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0",
        className,
      )}
      {...restProps}
    />
  )
}
