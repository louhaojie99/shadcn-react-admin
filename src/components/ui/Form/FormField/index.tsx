import { type FieldValues, type FieldPath, type ControllerProps, Controller } from "react-hook-form"
import { FormFieldContext } from "@/components/ui/Form/shared"

export type FormFieldProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = ControllerProps<TFieldValues, TName>

export const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>(
  props: FormFieldProps<TFieldValues, TName>,
) => {
  const { name, ...restProps } = props

  return (
    <FormFieldContext.Provider value={{ name }}>
      <Controller name={name} {...restProps} />
    </FormFieldContext.Provider>
  )
}
