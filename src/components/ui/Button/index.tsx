import type { FC, ComponentProps } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/utils/cn"
import { Slot } from "radix-ui"
import { Spin } from "../Spin"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary-hover",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary-emphasis underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        xs: "h-6 gap-1 rounded-md px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-md px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

interface ButtonAppearanceProps extends Omit<ComponentProps<"button">, "disabled"> {
  /** 按钮外观。 */
  variant?: VariantProps<typeof buttonVariants>["variant"]
  /** 按钮尺寸。 */
  size?: VariantProps<typeof buttonVariants>["size"]
}

export type ButtonProps = ButtonAppearanceProps &
  (
    | {
        /** 使用原生按钮。 */
        asChild?: false
        /** 是否禁用按钮。 */
        disabled?: boolean
        /** 是否显示加载指示并暂停点击。 */
        loading?: boolean
      }
    | {
        /** 使用子元素作为根节点，其交互状态由子元素管理。 */
        asChild: true
        /** 组合模式不提供原生按钮禁用状态。 */
        disabled?: never
        /** 组合模式不提供原生按钮加载状态。 */
        loading?: never
      }
  )

export const Button: FC<ButtonProps> = (props) => {
  const {
    className,
    variant = "default",
    size = "default",
    asChild = false,
    loading = false,
    disabled,
    type,
    children,
    ...restProps
  } = props

  const buttonProps = {
    "data-slot": "button",
    "data-variant": variant,
    "data-size": size,
    className: cn(buttonVariants({ variant, size, className })),
    ...restProps,
  }

  if (asChild) return <Slot.Root {...buttonProps}>{children}</Slot.Root>

  return (
    <button
      {...buttonProps}
      type={type ?? "button"}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && <Spin aria-hidden />}
      {children}
    </button>
  )
}
