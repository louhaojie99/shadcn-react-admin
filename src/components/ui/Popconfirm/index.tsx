import type { FC, ReactElement, ReactNode } from "react"
import { Popover } from "../Popover"
import { PopoverTrigger } from "../Popover/PopoverTrigger"
import { PopoverContent } from "../Popover/PopoverContent"
import { Popover as Primitive } from "radix-ui"
import { Button } from "../Button"
import { useId } from "react"

export type PopconfirmProps = {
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
}

export const Popconfirm: FC<PopconfirmProps> = (props) => {
  const { children, title, onConfirm, onCancel, confirmText = "确认", cancelText = "取消" } = props

  const titleId = useId()

  return (
    <Popover>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent aria-labelledby={titleId} className="grid gap-3">
        <div id={titleId} className="text-sm font-medium">
          {title}
        </div>
        <div className="flex justify-end gap-2">
          <Primitive.Close asChild>
            <Button type="button" size="sm" variant="outline" onClick={onCancel}>
              {cancelText}
            </Button>
          </Primitive.Close>
          <Primitive.Close asChild>
            <Button type="button" size="sm" onClick={onConfirm}>
              {confirmText}
            </Button>
          </Primitive.Close>
        </div>
      </PopoverContent>
    </Popover>
  )
}
