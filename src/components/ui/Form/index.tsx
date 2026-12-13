import type { ComponentPropsWithRef } from "react"
import { FormProvider, type FieldValues, type UseFormReturn } from "react-hook-form"

export interface FormProps<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
> extends ComponentPropsWithRef<"form"> {
  /** 由 React Hook Form 创建的表单实例。 */
  form: UseFormReturn<TFieldValues, TContext, TTransformedValues>
}

export const Form = <
  TFieldValues extends FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
>(
  props: FormProps<TFieldValues, TContext, TTransformedValues>,
) => {
  const { form, ...restProps } = props

  return (
    <FormProvider {...form}>
      <form {...restProps} />
    </FormProvider>
  )
}
