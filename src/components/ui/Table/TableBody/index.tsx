import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type TableBodyProps = ComponentProps<"tbody">

export function TableBody({ className, ...props }: TableBodyProps) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&_tr:last-child]:border-0", className)}
      {...props}
    />
  )
}
