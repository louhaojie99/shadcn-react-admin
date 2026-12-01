import { Input, type InputProps } from "../Input"
export type UploadProps = Omit<InputProps, "type" | "value" | "defaultValue"> & {
  onFilesChange?: (files: File[]) => void
}
export function Upload({ onChange, onFilesChange, ...props }: UploadProps) {
  return (
    <Input
      {...props}
      type="file"
      onChange={(event) => {
        onFilesChange?.(Array.from(event.currentTarget.files ?? []))
        onChange?.(event)
      }}
    />
  )
}
