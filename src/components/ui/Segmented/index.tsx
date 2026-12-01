import { RadioGroup } from "radix-ui"
import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/utils/lib/cn"
export type SegmentedProps = Omit<ComponentProps<typeof RadioGroup.Root>, "children"> & {
  options: ReadonlyArray<{ value: string; label: ReactNode; disabled?: boolean }>
}
export function Segmented({ options, defaultValue, className, ...props }: SegmentedProps) {
  return (
    <RadioGroup.Root
      orientation="horizontal"
      defaultValue={defaultValue ?? options.find((option) => !option.disabled)?.value}
      className={cn(
        "inline-flex rounded-lg bg-muted p-1 data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    >
      {options.map((option) => (
        <RadioGroup.Item
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          className="rounded-md px-3 py-1 text-sm disabled:opacity-50 data-[state=checked]:bg-background data-[state=checked]:shadow-sm"
        >
          {option.label}
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  )
}
