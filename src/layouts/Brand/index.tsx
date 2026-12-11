import type { FC } from "react"
import reactLogo from "@/assets/icons/react.svg"

export type BrandProps = {
  /** 是否仅显示品牌图标。 */
  compact?: boolean
}

export const Brand: FC<BrandProps> = (props) => {
  const { compact = false } = props

  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-50">
        <img src={reactLogo} alt="" width="24" height="22" />
      </div>
      {!compact && (
        <span className="truncate text-base font-semibold lg:motion-safe:transition-opacity lg:motion-safe:delay-100 lg:motion-safe:duration-100 lg:motion-safe:starting:opacity-0">
          React Admin
        </span>
      )}
    </div>
  )
}
