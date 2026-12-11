import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/cn"
import { Dialog as DialogPrimitive } from "radix-ui"
import { Button } from "@/components/ui/Button"

export interface ModalFooterProps extends ComponentProps<"div"> {
  /** 是否显示底部的关闭按钮。 */
  showCloseButton?: boolean
}

export const ModalFooter: FC<ModalFooterProps> = (props) => {
  const { className, showCloseButton = false, children, ...restProps } = props

  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...restProps}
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
