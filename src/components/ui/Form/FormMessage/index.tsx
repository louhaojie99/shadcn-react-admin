import type { FC, ComponentProps } from "react"
import { useFormField } from "@/components/ui/Form/shared"
import { cn } from "@/utils/lib/cn"

export type FormMessageProps = ComponentProps<"p">

export const FormMessage: FC<FormMessageProps> = (props) => {
  const { className, children, ...restProps } = props

  const { error, formMessageId } = useFormField()
  const body = error ? String(error?.message ?? "") : children

  if (!body) {
    return null
  }

  return (
    <p
      data-slot="form-message"
      id={formMessageId}
      className={cn("text-sm text-destructive", className)}
      {...restProps}
    >
      {body}
    </p>
  )
}
