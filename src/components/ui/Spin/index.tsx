import { LoaderCircle } from "lucide-react"
import type { FC, ComponentProps } from "react"
import { cn } from "@/utils/cn"

export interface SpinProps extends ComponentProps<"span"> {
  /** 供读屏软件播报的加载提示。 */
  label?: string
}

export const Spin: FC<SpinProps> = (props) => {
  const { label = "加载中", className, ...restProps } = props

  return (
    <span role="status" className={cn("inline-flex items-center", className)} {...restProps}>
      <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden />
      <span className="sr-only">{label}</span>
    </span>
  )
}
