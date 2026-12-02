import { Dialog } from "radix-ui"
import type { FC, ComponentProps, ReactElement, ReactNode } from "react"
import { X } from "lucide-react"
import { cn } from "@/utils/lib/cn"

export type DrawerProps = ComponentProps<typeof Dialog.Root> & {
  /** 抽屉标题。 */
  title: ReactNode
  /** 抽屉说明。 */
  description?: ReactNode
  /** 打开抽屉的触发元素。 */
  trigger?: ReactElement
  /** 抽屉出现的位置。 */
  side?: "left" | "right"
  /** 抽屉内容区域的样式类名。 */
  className?: string
}

export const Drawer: FC<DrawerProps> = (props) => {
  const { title, description, trigger, side = "right", className, children, ...restProps } = props

  return (
    <Dialog.Root {...restProps}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <Dialog.Content
          {...(!description && { "aria-describedby": undefined })}
          className={cn(
            "fixed inset-y-0 z-50 flex w-[min(24rem,90vw)] flex-col gap-4 overflow-auto bg-background p-6 shadow-lg motion-safe:data-[state=open]:animate-in",
            side === "left"
              ? "left-0 border-r motion-safe:slide-in-from-left"
              : "right-0 border-l motion-safe:slide-in-from-right",
            className,
          )}
        >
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
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
