import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"

export type TableHeaderProps = ComponentProps<"thead">

export function TableHeader({ className, ...props }: TableHeaderProps) {
  return <thead data-slot="table-header" className={cn("[&_tr]:border-b", className)} {...props} />
}
