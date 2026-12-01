import { Dialog } from "radix-ui"
import type { ComponentProps, ReactElement, ReactNode } from "react"
import { X } from "lucide-react"
import { cn } from "@/utils/lib/cn"
export type DrawerProps = ComponentProps<typeof Dialog.Root> & {
  title: ReactNode
  description?: ReactNode
  trigger?: ReactElement
  side?: "left" | "right"
  className?: string
}
export function Drawer({
  title,
  description,
  trigger,
  side = "right",
  className,
  children,
  ...props
}: DrawerProps) {
  return (
    <Dialog.Root {...props}>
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
