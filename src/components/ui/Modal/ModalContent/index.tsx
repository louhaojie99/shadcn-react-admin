import type { FC, ComponentProps } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { ModalPortal } from "../ModalPortal"
import { ModalOverlay } from "../ModalOverlay"
import { cn } from "@/utils/cn"
import { XIcon } from "lucide-react"

export interface ModalContentProps extends ComponentProps<typeof DialogPrimitive.Content> {
  /** 是否显示右上角的关闭按钮。 */
  showCloseButton?: boolean
  /** 遮罩层的样式类名。 */
  overlayClassName?: string
}

export const ModalContent: FC<ModalContentProps> = (props) => {
  const { className, children, showCloseButton = true, overlayClassName, ...restProps } = props

  return (
    <ModalPortal data-slot="dialog-portal">
      <ModalOverlay className={overlayClassName} />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] max-h-[calc(100dvh-2rem)] gap-4 overflow-y-auto rounded-lg border bg-background p-6 shadow-lg duration-200 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:max-w-lg",
          className,
        )}
        {...restProps}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className="group/close absolute top-3 right-3 rounded p-1 opacity-70 ring-offset-background hover:bg-accent hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none motion-safe:transition-[background-color,opacity] data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
          >
            <XIcon className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/close:rotate-15" />
            <span className="sr-only">关闭</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </ModalPortal>
  )
}
