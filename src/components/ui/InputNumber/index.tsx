import { Input, type InputProps } from "../Input"
export type InputNumberProps = Omit<InputProps, "type"> & {
  onValueChange?: (value: number | null) => void
}
export function InputNumber({ onChange, onValueChange, ...props }: InputNumberProps) {
  return (
    <Input
      {...props}
      type="number"
      onChange={(event) => {
        const value = event.currentTarget.valueAsNumber
        onValueChange?.(Number.isNaN(value) ? null : value)
        onChange?.(event)
      }}
    />
  )
}
