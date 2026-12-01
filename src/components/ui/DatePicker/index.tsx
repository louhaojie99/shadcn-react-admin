import { Input, type InputProps } from "../Input"
export type DatePickerProps = Omit<InputProps, "type">
export function DatePicker(props: DatePickerProps) {
  return <Input {...props} type="date" />
}
