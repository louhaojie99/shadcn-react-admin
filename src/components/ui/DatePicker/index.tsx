import type { FC } from "react"
import { Input, type InputProps } from "../Input"

export type DatePickerProps = Omit<InputProps, "type">

export const DatePicker: FC<DatePickerProps> = (props) => {
  return <Input {...props} type="date" />
}
