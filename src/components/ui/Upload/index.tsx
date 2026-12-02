import type { FC } from "react"
import { Input, type InputProps } from "../Input"

export type UploadProps = Omit<InputProps, "type" | "value" | "defaultValue"> & {
  /** 选择变化时接收当前文件列表。 */
  onFilesChange?: (files: File[]) => void
}

export const Upload: FC<UploadProps> = (props) => {
  const { onChange, onFilesChange, ...restProps } = props

  return (
    <Input
      {...restProps}
      type="file"
      onChange={(event) => {
        onFilesChange?.(Array.from(event.currentTarget.files ?? []))
        onChange?.(event)
      }}
    />
  )
}
