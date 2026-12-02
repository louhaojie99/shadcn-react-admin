import type { FC, ComponentProps } from "react"
import { Label as LabelPrimitive } from "radix-ui"
import { useFormField } from "@/components/ui/Form/shared"
import { cn } from "@/utils/lib/cn"

export type FormLabelProps = ComponentProps<typeof LabelPrimitive.Root>

export const FormLabel: FC<FormLabelProps> = (props) => {
  const { className, ...restProps } = props

  const { error, formItemId } = useFormField()

  return (
    <LabelPrimitive.Root
      data-slot="form-label"
      data-error={!!error}
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium data-[error=true]:text-destructive",
        className,
      )}
      htmlFor={formItemId}
      {...restProps}
    />
  )
}
