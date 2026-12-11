import type { FC } from "react"
import { ChevronsLeft } from "lucide-react"
import { Button, Tooltip } from "@/components/ui"
import { cn } from "@/utils/cn"
import { Brand } from "../Brand"
import { Navigation } from "../Navigation"

export type AsideProps = {
  /** 是否收起侧边栏。 */
  collapsed: boolean
  /** 切换时接收新的收起状态。 */
  onCollapsedChange: (collapsed: boolean) => void
}

export const Aside: FC<AsideProps> = (props) => {
  const { collapsed, onCollapsedChange } = props
  const toggleLabel = collapsed ? "展开侧边栏" : "收起侧边栏"

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-sidebar-border bg-sidebar motion-safe:transition-[width] motion-safe:duration-200 lg:flex",
        collapsed ? "w-18" : "w-54",
      )}
      aria-label="侧边导航"
    >
      <div
        className={cn(
          "flex h-14 shrink-0 items-center pr-3 motion-safe:transition-[padding] motion-safe:duration-200",
          collapsed ? "pl-5" : "pl-3",
        )}
      >
        <Brand compact={collapsed} />
      </div>
      <Tooltip content={toggleLabel} side="right" sideOffset={10}>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className="group absolute top-19 -right-px z-10 h-10 w-6 translate-x-1/2 -translate-y-1/2 rounded-full bg-transparent text-sidebar-accent-foreground hover:bg-transparent hover:text-primary-emphasis"
          aria-label={toggleLabel}
          aria-expanded={!collapsed}
          aria-controls="desktop-sidebar-navigation"
          onClick={() => onCollapsedChange(!collapsed)}
        >
          <span className="flex h-9 w-4.5 items-center justify-center rounded-full bg-sidebar-accent transition-colors group-hover:bg-sidebar-accent-hover group-active:bg-secondary-hover">
            <ChevronsLeft
              className={cn(
                "size-4 motion-safe:transition-transform motion-safe:duration-200",
                collapsed && "rotate-180",
              )}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </span>
        </Button>
      </Tooltip>
      <div id="desktop-sidebar-navigation" className="flex-1 px-3 py-4">
        <Navigation collapsed={collapsed} />
      </div>
    </aside>
  )
}
