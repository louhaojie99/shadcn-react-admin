import { LoaderCircle } from "lucide-react"
import type { ComponentProps } from "react"
import { cn } from "@/utils/lib/cn"
export type SpinProps = ComponentProps<"span"> & { label?: string }
export function Spin({ label = "加载中", className, ...props }: SpinProps) {
  return (
    <span role="status" className={cn("inline-flex items-center", className)} {...props}>
      <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  )
}
