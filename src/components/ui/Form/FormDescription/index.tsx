import type { ComponentProps } from "react"
import { useFormField } from "@/components/ui/Form/shared"
import { cn } from "@/utils/lib/cn"

export type FormDescriptionProps = ComponentProps<"p">

export function FormDescription({ className, ...props }: FormDescriptionProps) {
  const { formDescriptionId } = useFormField()

  return (
    <p
      data-slot="form-description"
      id={formDescriptionId}
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}
