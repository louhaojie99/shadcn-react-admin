import type { FC, ComponentProps } from "react"
import { useFormField } from "@/components/ui/Form/shared"
import { cn } from "@/utils/lib/cn"

export type FormDescriptionProps = ComponentProps<"p">

export const FormDescription: FC<FormDescriptionProps> = (props) => {
  const { className, ...restProps } = props

  const { formDescriptionId } = useFormField()

  return (
    <p
      data-slot="form-description"
      id={formDescriptionId}
      className={cn("text-sm text-muted-foreground", className)}
      {...restProps}
    />
  )
}
