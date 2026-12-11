import type { FC } from "react"
import { Input, type InputProps } from "../Input"

export interface InputNumberProps extends Omit<InputProps, "type"> {
  /** 数值变化时调用，空值或无效输入时传入 null。 */
  onValueChange?: (value: number | null) => void
}

export const InputNumber: FC<InputNumberProps> = (props) => {
  const { onChange, onValueChange, ...restProps } = props

  return (
    <Input
      {...restProps}
      type="number"
      onChange={(event) => {
        const value = event.currentTarget.valueAsNumber
        onValueChange?.(Number.isNaN(value) ? null : value)
        onChange?.(event)
      }}
    />
  )
}
