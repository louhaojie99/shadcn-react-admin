import { Children, cloneElement, isValidElement } from "react"
import type { ReactElement } from "react"
import type { ControllerRenderProps, FieldValues } from "react-hook-form"
import {
  Checkbox,
  DatePicker,
  FormControl,
  Input,
  InputNumber,
  RadioGroup,
  Segmented,
  Select,
  SelectTrigger,
  Switch,
} from "@/components/ui"
import type { SelectProps, SelectTriggerProps } from "@/components/ui"
import { cn } from "@/utils/cn"
import type { SearchFormItem } from "./index"

export type SearchFormControlProps<T extends FieldValues> = {
  /** 表单项配置的控件。 */
  children: SearchFormItem<T>["children"]
  /** React Hook Form 字段属性。 */
  field: ControllerRenderProps<T>
  /** 是否禁用控件。 */
  disabled: boolean
}

export const SearchFormControl = <T extends FieldValues>(props: SearchFormControlProps<T>) => {
  const { children, field, disabled } = props
  const custom = typeof children === "function"
  const control = (custom ? children(field) : children) as ReactElement<Record<string, unknown>>

  if (control.type === Select) {
    const select = control as ReactElement<SelectProps>

    return cloneElement(select, {
      disabled: disabled || select.props.disabled,
      ...(custom
        ? {}
        : { name: field.name, value: field.value ?? "", onValueChange: field.onChange }),
      children: Children.map(select.props.children, (child) => {
        if (!isValidElement<SelectTriggerProps>(child) || child.type !== SelectTrigger) return child

        return (
          <FormControl>
            {cloneElement(child, {
              ref: field.ref,
              onBlur: field.onBlur,
              className: cn("w-full", child.props.className),
            })}
          </FormControl>
        )
      }),
    })
  }

  if (custom) return <FormControl>{control}</FormControl>

  const fieldProps = {
    name: field.name,
    ref: field.ref,
    onBlur: field.onBlur,
    disabled: disabled || Boolean(control.props.disabled),
  }

  if (control.type === Checkbox || control.type === Switch) {
    return (
      <FormControl>
        {cloneElement(control, {
          ...fieldProps,
          checked: field.value ?? false,
          onCheckedChange: field.onChange,
        })}
      </FormControl>
    )
  }

  if (control.type === RadioGroup || control.type === Segmented) {
    return (
      <FormControl>
        {cloneElement(control, {
          ...fieldProps,
          value: field.value ?? "",
          onValueChange: field.onChange,
        })}
      </FormControl>
    )
  }

  const isTextInput =
    control.type === "input" ||
    control.type === "textarea" ||
    control.type === "select" ||
    control.type === Input ||
    control.type === Input.Password ||
    control.type === InputNumber ||
    control.type === DatePicker

  return (
    <FormControl>
      {cloneElement(control, {
        ...fieldProps,
        value: isTextInput ? (field.value ?? "") : field.value,
        onChange: field.onChange,
      })}
    </FormControl>
  )
}
