import type { FC, ComponentProps } from "react"
import { useId } from "react"
import { FormItemContext } from "@/components/ui/Form/shared"
import { cn } from "@/utils/lib/cn"

export type FormItemProps = ComponentProps<"div">

export const FormItem: FC<FormItemProps> = (props) => {
  const { className, ...restProps } = props

  const id = useId()

  return (
    <FormItemContext.Provider value={{ id }}>
      <div data-slot="form-item" className={cn("grid gap-2", className)} {...restProps} />
    </FormItemContext.Provider>
  )
}
