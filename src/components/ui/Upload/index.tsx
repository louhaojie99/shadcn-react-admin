import { useRef } from "react"
import type { FC, ReactNode } from "react"
import { UploadIcon } from "lucide-react"
import { cn } from "@/utils/cn"
import { Button } from "../Button"
import type { InputProps } from "../Input"

export interface UploadProps extends Omit<
  InputProps,
  "type" | "value" | "defaultValue" | "children"
> {
  /** 选择变化时接收当前文件列表。 */
  onFilesChange?: (files: File[]) => void
  /** 上传触发按钮的显示内容。 */
  children?: ReactNode
  /** 上传触发按钮的外观。 */
  variant?: "button" | "link"
}

export const Upload: FC<UploadProps> = (props) => {
  const {
    onChange,
    onFilesChange,
    children = "选择文件",
    variant = "button",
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
          onFilesChange?.(Array.from(event.currentTarget.files ?? []))
          onChange?.(event)
        }}
      />
      <Button
        type="button"
        variant={variant === "link" ? "link" : "outline"}
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
      >
        <UploadIcon aria-hidden="true" />
        {children}
      </Button>
    </span>
  )
}
