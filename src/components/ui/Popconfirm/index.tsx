import type { ReactElement, ReactNode } from "react"
import { Popover } from "../Popover"
import { PopoverTrigger } from "../Popover/PopoverTrigger"
import { PopoverContent } from "../Popover/PopoverContent"
import { Popover as Primitive } from "radix-ui"
import { Button } from "../Button"
import { useId } from "react"

export type PopconfirmProps = {
  children: ReactElement
  title: ReactNode
  onConfirm: () => void
  onCancel?: () => void
  confirmText?: string
  cancelText?: string
}
export function Popconfirm({
  children,
  title,
  onConfirm,
  onCancel,
  confirmText = "确认",
  cancelText = "取消",
}: PopconfirmProps) {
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
