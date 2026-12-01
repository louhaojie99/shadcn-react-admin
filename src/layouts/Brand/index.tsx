import reactLogo from "@/assets/react.svg"

interface BrandProps {
  compact?: boolean
}

export function Brand({ compact = false }: BrandProps) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sky-50">
        <img src={reactLogo} alt="" width="24" height="22" />
      </div>
      {!compact && <span className="truncate text-base font-semibold">React Admin</span>}
    </div>
  )
}
