import { Dialog } from "radix-ui"
import { useId } from "react"
import type { FC, ComponentProps, ReactElement, ReactNode } from "react"
import { X } from "lucide-react"
import { cn } from "@/utils/cn"
import { ResizeHandle } from "./ResizeHandle"
import { useDrawerResize } from "./hooks/useDrawerResize"

export interface DrawerProps extends ComponentProps<typeof Dialog.Root> {
  /** 抽屉标题。 */
  title: ReactNode
  /** 抽屉说明。 */
  description?: ReactNode
  /** 打开抽屉的触发元素。 */
  trigger?: ReactElement
  /** 抽屉出现的位置。 */
  side?: "left" | "right"
  /** 是否允许调整宽度，默认关闭。 */
  resizable?: boolean
  /** 抽屉内容区域的样式类名。 */
  className?: string
}

export const Drawer: FC<DrawerProps> = (props) => {
  const {
    title,
    description,
    trigger,
    side = "right",
    resizable = false,
    className,
    children,
    ...restProps
  } = props
  const paneId = useId()
  const { contentRef, width, handleProps } = useDrawerResize(side)
  const content = (
    <>
      <div className="flex items-center justify-between gap-4">
        <Dialog.Title className="text-lg font-semibold">{title}</Dialog.Title>
        <Dialog.Close aria-label="关闭" className="rounded p-1">
          <X size={18} />
        </Dialog.Close>
      </div>
      {description && (
        <Dialog.Description className="text-sm text-muted-foreground">
          {description}
        </Dialog.Description>
      )}
      {children}
    </>
  )

  return (
    <Dialog.Root {...restProps}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <Dialog.Content
          {...(!description && { "aria-describedby": undefined })}
          ref={resizable ? contentRef : undefined}
          style={resizable ? { width } : undefined}
          className={cn(
            "fixed inset-y-0 z-50 flex w-[min(24rem,90vw)] flex-col gap-4 overflow-auto bg-background p-6 shadow-lg motion-safe:data-[state=open]:animate-in",
            side === "left"
              ? "left-0 motion-safe:slide-in-from-left"
              : "right-0 motion-safe:slide-in-from-right",
            !resizable && (side === "left" ? "border-r" : "border-l"),
            className,
            resizable && "min-w-[min(240px,90vw)] max-w-[90vw] overflow-hidden",
          )}
        >
          {resizable ? (
            <>
              <div id={paneId} className="flex min-h-0 flex-1 flex-col gap-[inherit] overflow-auto">
                {content}
              </div>
              <ResizeHandle side={side} aria-controls={paneId} {...handleProps} />
            </>
          ) : (
            content
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
