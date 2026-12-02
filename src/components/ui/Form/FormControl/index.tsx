import type { FC, ComponentProps } from "react"
import { Slot } from "radix-ui"
import { useFormField } from "@/components/ui/Form/shared"

export type FormControlProps = ComponentProps<typeof Slot.Root>

export const FormControl: FC<FormControlProps> = (props) => {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField()

  return (
    <Slot.Root
      data-slot="form-control"
      id={formItemId}
      aria-describedby={!error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`}
      aria-invalid={!!error}
      {...props}
    />
  )
}
