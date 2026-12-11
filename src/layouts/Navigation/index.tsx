import type { FC } from "react"
import { ClipboardList, LayoutGrid } from "lucide-react"
import { NavLink } from "react-router"
import { Tooltip } from "@/components/ui/Tooltip"

const linkClassName =
  "flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3.5 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-medium aria-[current=page]:text-sidebar-accent-foreground aria-[current=page]:hover:bg-sidebar-accent-hover aria-[current=page]:hover:text-sidebar-accent-foreground"

const labelClassName =
  "min-w-0 truncate lg:motion-safe:transition-opacity lg:motion-safe:delay-100 lg:motion-safe:duration-100 lg:motion-safe:starting:opacity-0"

export type NavigationProps = {
  /** 是否以收起状态显示导航。 */
  collapsed?: boolean
  /** 完成导航后的回调。 */
  onNavigate?: () => void
}

export const Navigation: FC<NavigationProps> = (props) => {
  const { collapsed = false, onNavigate } = props

  return (
    <nav className="flex w-full flex-col gap-1.5" aria-label="主导航">
      <Tooltip enabled={collapsed} content="组件预览" side="right" sideOffset={24}>
        <NavLink
          to="/workspace/components"
          className={linkClassName}
          aria-label="组件预览"
          onClick={onNavigate}
        >
          <LayoutGrid className="size-4.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          {!collapsed && <span className={labelClassName}>组件预览</span>}
        </NavLink>
      </Tooltip>
      <Tooltip enabled={collapsed} content="任务列表" side="right" sideOffset={24}>
        <NavLink
          to="/workspace/example"
          className={linkClassName}
          aria-label="任务列表"
          onClick={onNavigate}
        >
          <ClipboardList className="size-4.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          {!collapsed && <span className={labelClassName}>任务列表</span>}
        </NavLink>
      </Tooltip>
    </nav>
  )
}
