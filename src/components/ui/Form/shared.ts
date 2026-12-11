import { useFormContext, useFormState } from "react-hook-form"
import { createContext, useContext } from "react"

export const FormFieldContext = createContext<{ name: string } | null>(null)
export const FormItemContext = createContext<{ id: string } | null>(null)

/** 获取当前字段的校验状态和无障碍关联标识。 */
export const useFormField = () => {
  const field = useContext(FormFieldContext)
  const item = useContext(FormItemContext)
  const form = useFormContext()

  if (!form || !field || !item) {
    throw new Error(
      "FormLabel、FormControl、FormDescription 和 FormMessage 必须在 Form、FormField、FormItem 内使用。",
    )
  }

  const formState = useFormState({ control: form.control, name: field.name })
  const fieldState = form.getFieldState(field.name, formState)

  return {
    formItemId: `${item.id}-form-item`,
    formDescriptionId: `${item.id}-form-item-description`,
    formMessageId: `${item.id}-form-item-message`,
    ...fieldState,
  }
}
