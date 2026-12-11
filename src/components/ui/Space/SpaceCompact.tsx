import type { ComponentProps, FC } from "react"
import { cn } from "@/utils/cn"

export interface SpaceCompactProps extends ComponentProps<"div"> {
  /** 控件排列方向。 */
  direction?: "horizontal" | "vertical"
  /** 是否占满父容器宽度。 */
  block?: boolean
}

export const SpaceCompact: FC<SpaceCompactProps> = (props) => {
  const { direction = "horizontal", block = false, className, ...restProps } = props

  return (
    <div
      data-slot="space-compact"
      data-direction={direction}
      className={cn(
        "isolate inline-flex min-w-0 [&>:not([hidden],[aria-hidden=true])]:relative [&>:not([hidden],[aria-hidden=true])]:min-w-0 [&>:not([hidden],[aria-hidden=true]):hover]:z-10 [&>:not([hidden],[aria-hidden=true]):focus-within]:z-20 [&>:not([hidden],[aria-hidden=true])[data-state=open]]:z-20 [&>:not([hidden],[aria-hidden=true])[aria-invalid=true]]:z-10",
        direction === "vertical"
          ? "flex-col items-stretch [&>:nth-child(n+2_of_:not([hidden],[aria-hidden=true]))]:-mt-px [&>:nth-child(n+2_of_:not([hidden],[aria-hidden=true]))]:rounded-t-none [&>:nth-last-child(n+2_of_:not([hidden],[aria-hidden=true]))]:rounded-b-none [&>:nth-child(n+2_of_:not([hidden],[aria-hidden=true]))[data-slot=input-password]>*]:rounded-t-none [&>:nth-last-child(n+2_of_:not([hidden],[aria-hidden=true]))[data-slot=input-password]>*]:rounded-b-none"
          : "items-stretch [&>:nth-child(n+2_of_:not([hidden],[aria-hidden=true]))]:-ms-px [&>:nth-child(n+2_of_:not([hidden],[aria-hidden=true]))]:rounded-s-none [&>:nth-last-child(n+2_of_:not([hidden],[aria-hidden=true]))]:rounded-e-none [&>:nth-child(n+2_of_:not([hidden],[aria-hidden=true]))[data-slot=input-password]>*]:rounded-s-none [&>:nth-last-child(n+2_of_:not([hidden],[aria-hidden=true]))[data-slot=input-password]>*]:rounded-e-none",
        block && "flex w-full",
        className,
      )}
      {...restProps}
    />
  )
}
