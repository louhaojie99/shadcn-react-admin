import type { ComponentProps } from "react"
import { useFormField } from "@/components/ui/Form/shared"
import { cn } from "@/utils/lib/cn"

export type FormMessageProps = ComponentProps<"p">

export function FormMessage({ className, ...props }: FormMessageProps) {
  const { error, formMessageId } = useFormField()
  const body = error ? String(error?.message ?? "") : props.children

  if (!body) {
    return null
  }

  return (
    <p
      data-slot="form-message"
      id={formMessageId}
      className={cn("text-sm text-destructive", className)}
      {...props}
    >
      {body}
    </p>
  )
}
