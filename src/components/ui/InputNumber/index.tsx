import type { FC } from "react"
import { Input, type InputProps } from "../Input"

export interface InputNumberProps extends Omit<
  InputProps,
  "type" | "value" | "defaultValue" | "onChange"
> {
  /** 当前数值，null 表示空值。 */
  value?: number | null
  /** 初始数值。 */
  defaultValue?: number
  /** 数值变化时调用，空值或无效输入时传入 null。 */
  onValueChange?: (value: number | null) => void
}

export const InputNumber: FC<InputNumberProps> = (props) => {
  const { value, defaultValue, onValueChange, ...restProps } = props

  return (
    <Input
      {...restProps}
      type="number"
      value={value === null ? "" : value}
      defaultValue={defaultValue}
      onChange={(event) => {
        const nextValue = event.currentTarget.valueAsNumber
        onValueChange?.(Number.isNaN(nextValue) ? null : nextValue)
      }}
    />
  )
}
