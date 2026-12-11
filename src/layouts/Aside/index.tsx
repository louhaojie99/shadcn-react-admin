import type { FC } from "react"
import { PanelLeftClose, PanelLeftOpen } from "lucide-react"
import { Button } from "@/components/ui"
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

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-sidebar-border bg-sidebar transition-[width] duration-200 lg:flex",
        collapsed ? "w-20" : "w-58",
      )}
      aria-label="侧边导航"
    >
      <div
        className={cn(
          "relative flex h-16 shrink-0 items-center px-4",
          collapsed ? "justify-center" : "gap-3",
        )}
      >
        <div className={cn("min-w-0", !collapsed && "flex-1")}>
          <Brand compact={collapsed} />
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          className={cn(
            "shrink-0",
            collapsed &&
              "absolute top-4 -right-4 border border-sidebar-border bg-sidebar shadow-sm",
          )}
          aria-label={collapsed ? "展开侧边栏" : "收起侧边栏"}
          aria-expanded={!collapsed}
          onClick={() => onCollapsedChange(!collapsed)}
        >
          {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
        </Button>
      </div>
      <div className="flex-1 px-3 py-4">
        <Navigation collapsed={collapsed} />
      </div>
    </aside>
  )
}
