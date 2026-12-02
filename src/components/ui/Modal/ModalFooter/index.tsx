import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"
import { Dialog as DialogPrimitive } from "radix-ui"
import { Button } from "@/components/ui/Button"

export type ModalFooterProps = ComponentProps<"div"> & {
  showCloseButton?: boolean
}

export function ModalFooter({
  className,
  showCloseButton = false,
  children,
  ...props
}: ModalFooterProps) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button variant="outline">关闭</Button>
        </DialogPrimitive.Close>
      )}
    </div>
  )
}
