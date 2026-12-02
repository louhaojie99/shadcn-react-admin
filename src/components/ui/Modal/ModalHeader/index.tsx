import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type ModalHeaderProps = ComponentProps<"div">

export function ModalHeader({ className, ...props }: ModalHeaderProps) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  )
}
