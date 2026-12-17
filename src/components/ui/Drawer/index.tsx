import { Dialog } from "radix-ui"
import { useId } from "react"
import type { FC, ComponentProps, ReactElement, ReactNode } from "react"
import { X } from "lucide-react"
import { cn } from "@/utils/cn"
import { ResizeHandle } from "./ResizeHandle"
import { drawerMinWidth, useDrawerResize } from "./hooks/useDrawerResize"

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
  /** 可拖拽抽屉的最大宽度（像素），受视口宽度限制，未设置时为视口宽度的 90%。 */
  maxWidth?: number
  /** 抽屉内容区域的样式类名。 */
  className?: string
  /** 标题栏的样式类名。 */
  headerClassName?: string
  /** 可拖拽抽屉内部内容容器的样式类名。 */
  paneClassName?: string
  /** 关闭时自定义焦点恢复。 */
  onCloseAutoFocus?: ComponentProps<typeof Dialog.Content>["onCloseAutoFocus"]
}

export const Drawer: FC<DrawerProps> = (props) => {
  const {
    title,
    description,
    trigger,
    side = "right",
    resizable = false,
    maxWidth,
    className,
    headerClassName,
    paneClassName,
    onCloseAutoFocus,
    children,
    ...restProps
  } = props
  const paneId = useId()
  const { contentRef, width, handleProps } = useDrawerResize(side, maxWidth)
  const maxWidthStyle = maxWidth === undefined ? "90vw" : `min(${maxWidth}px, 100vw)`
  const content = (
    <>
      <div className={cn("flex items-center justify-between gap-4", headerClassName)}>
        <Dialog.Title className="text-lg font-semibold">{title}</Dialog.Title>
        <Dialog.Close
          aria-label="关闭"
          className="group/close rounded p-1 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring motion-safe:transition-colors"
        >
          <X
            size={18}
            className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover/close:rotate-15"
            aria-hidden
          />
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
          onCloseAutoFocus={onCloseAutoFocus}
          ref={resizable ? contentRef : undefined}
          style={
            resizable
              ? {
                  width,
                  minWidth: `min(${drawerMinWidth}px, ${maxWidthStyle})`,
                  maxWidth: maxWidthStyle,
                }
              : undefined
          }
          className={cn(
            "fixed inset-y-0 z-50 flex w-[min(24rem,90vw)] flex-col gap-4 overflow-auto bg-background p-6 shadow-lg motion-safe:data-[state=open]:animate-in",
            side === "left"
              ? "left-0 motion-safe:slide-in-from-left"
              : "right-0 motion-safe:slide-in-from-right",
            !resizable && (side === "left" ? "border-r" : "border-l"),
            className,
            resizable && "overflow-clip",
          )}
        >
          {resizable ? (
            <>
              <div
                id={paneId}
                className={cn(
                  "flex min-h-0 flex-1 flex-col gap-[inherit] overflow-auto",
                  paneClassName,
                )}
              >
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
