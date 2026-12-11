import { useId, useState, type FC, type ReactElement, type ReactNode } from "react"
import { useControllableValue, useLockFn } from "ahooks"
import type { Awaitable } from "@/types"
import { Popover as Primitive } from "radix-ui"
import { Popover, type PopoverProps } from "../Popover"
import { PopoverTrigger } from "../Popover/PopoverTrigger"
import { PopoverContent, type PopoverContentProps } from "../Popover/PopoverContent"
import { Button } from "../Button"

export interface PopconfirmProps extends Pick<
  PopoverProps,
  "open" | "defaultOpen" | "onOpenChange"
> {
  /** 打开确认框的触发元素。 */
  children: ReactElement
  /** 确认提示内容。 */
  title: ReactNode
  /** 执行确认操作；异步操作返回 false 时保留确认框。 */
  onConfirm: () => Awaitable<void | boolean>
  /** 确认按钮文字。 */
  confirmText?: string
  /** 取消按钮文字。 */
  cancelText?: string
  /** 确认按钮外观。 */
  confirmVariant?: "default" | "destructive"
  /** 关闭时自定义焦点恢复。 */
  onCloseAutoFocus?: PopoverContentProps["onCloseAutoFocus"]
}

export const Popconfirm: FC<PopconfirmProps> = (props) => {
  const {
    children,
    title,
    onConfirm,
    confirmText = "确认",
    cancelText = "取消",
    confirmVariant = "default",
    onCloseAutoFocus,
  } = props
  const [open, setOpen] = useControllableValue<boolean>(props, {
    defaultValue: false,
    valuePropName: "open",
    defaultValuePropName: "defaultOpen",
    trigger: "onOpenChange",
  })
  const [pending, setPending] = useState(false)
  const titleId = useId()

  const handleConfirm = useLockFn(async () => {
    setPending(true)
    try {
      if ((await onConfirm()) !== false) setOpen(false)
    } finally {
      setPending(false)
    }
  })

  return (
    <Popover
      open={open ?? false}
      onOpenChange={(nextOpen) => {
        if (!pending) setOpen(nextOpen)
      }}
    >
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent
        aria-labelledby={titleId}
        className="grid max-w-[calc(100vw-1.5rem)] gap-3"
        collisionPadding={12}
        onCloseAutoFocus={onCloseAutoFocus}
        onEscapeKeyDown={(event) => {
          if (pending) event.preventDefault()
        }}
        onInteractOutside={(event) => {
          if (pending) event.preventDefault()
        }}
      >
        <div id={titleId} className="text-sm font-normal wrap-break-word whitespace-normal">
          {title}
        </div>
        <div className="flex justify-end gap-2">
          <Primitive.Close asChild>
            <Button size="sm" variant="outline" disabled={pending} className="font-normal">
              {cancelText}
            </Button>
          </Primitive.Close>
          <Button size="sm" variant={confirmVariant} loading={pending} onClick={handleConfirm}>
            {confirmText}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
