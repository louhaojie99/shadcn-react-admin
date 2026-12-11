import { useId, type FC, type ReactElement, type ReactNode } from "react"
import { Popover, type PopoverProps } from "../Popover"
import { PopoverTrigger } from "../Popover/PopoverTrigger"
import { PopoverContent, type PopoverContentProps } from "../Popover/PopoverContent"
import { Popover as Primitive } from "radix-ui"
import { Button } from "../Button"

export interface PopconfirmProps extends Pick<PopoverProps, "open" | "onOpenChange"> {
  /** 打开确认框的触发元素。 */
  children: ReactElement
  /** 确认提示内容。 */
  title: ReactNode
  /** 点击确认按钮时调用。 */
  onConfirm: () => void
  /** 点击取消按钮时调用。 */
  onCancel?: () => void
  /** 确认按钮文字。 */
  confirmText?: string
  /** 取消按钮文字。 */
  cancelText?: string
  /** 确认按钮外观。 */
  confirmVariant?: "default" | "destructive"
  /** 是否正在提交，此时暂停确认与关闭。 */
  loading?: boolean
  /** 点击确认后是否自动关闭，异步提交可关闭此行为并控制 open。 */
  closeOnConfirm?: boolean
  /** 关闭时自定义焦点恢复。 */
  onCloseAutoFocus?: PopoverContentProps["onCloseAutoFocus"]
}

export const Popconfirm: FC<PopconfirmProps> = (props) => {
  const {
    children,
    title,
    onConfirm,
    onCancel,
    confirmText = "确认",
    cancelText = "取消",
    confirmVariant = "default",
    loading = false,
    closeOnConfirm = true,
    open,
    onOpenChange,
    onCloseAutoFocus,
  } = props

  const titleId = useId()
  const confirmButton = (
    <Button type="button" size="sm" variant={confirmVariant} loading={loading} onClick={onConfirm}>
      {confirmText}
    </Button>
  )

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent
        aria-labelledby={titleId}
        className="grid max-w-[calc(100vw-1.5rem)] gap-3"
        collisionPadding={12}
        onCloseAutoFocus={onCloseAutoFocus}
        onEscapeKeyDown={(event) => {
          if (loading) event.preventDefault()
        }}
        onInteractOutside={(event) => {
          if (loading) event.preventDefault()
        }}
      >
        <div id={titleId} className="text-sm font-normal wrap-break-word whitespace-normal">
          {title}
        </div>
        <div className="flex justify-end gap-2">
          <Primitive.Close asChild>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={loading}
              onClick={onCancel}
              className="font-normal"
            >
              {cancelText}
            </Button>
          </Primitive.Close>
          {closeOnConfirm ? (
            <Primitive.Close asChild>{confirmButton}</Primitive.Close>
          ) : (
            confirmButton
          )}
        </div>
      </PopoverContent>
    </Popover>
  )
}
