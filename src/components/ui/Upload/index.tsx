import { useRef } from "react"
import type { FC, ReactNode } from "react"
import { UploadIcon } from "lucide-react"
import { cn } from "@/utils/cn"
import { Button } from "../Button"
import type { InputProps } from "../Input"

export interface UploadProps extends Omit<
  InputProps,
  "type" | "value" | "defaultValue" | "children" | "onChange" | "ref"
> {
  /** 选择变化时接收当前文件列表。 */
  onChange?: (files: File[]) => void
  /** 上传触发按钮的显示内容。 */
  children?: ReactNode
  /** 上传触发按钮的外观。 */
  variant?: "outline" | "link"
}

export const Upload: FC<UploadProps> = (props) => {
  const {
    onChange,
    children = "选择文件",
    variant = "outline",
    className,
    disabled,
    ...restProps
  } = props
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <span className={cn("inline-flex", className)}>
      <input
        ref={inputRef}
        {...restProps}
        type="file"
        hidden
        disabled={disabled}
        tabIndex={-1}
        onChange={(event) => {
          onChange?.(Array.from(event.currentTarget.files ?? []))
        }}
      />
      <Button
        type="button"
        variant={variant}
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
      >
        <UploadIcon aria-hidden="true" />
        {children}
      </Button>
    </span>
  )
}
