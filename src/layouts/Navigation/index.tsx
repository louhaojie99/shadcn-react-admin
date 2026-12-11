import type { FC } from "react"
import { Box } from "lucide-react"
import { NavLink } from "react-router"
import { Tooltip } from "@/components/ui/Tooltip"
import { cn } from "@/utils/cn"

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
      <Tooltip enabled={collapsed} content="前端资产" side="right" sideOffset={24}>
        <NavLink
          to="/workspace/components"
          className={cn(
            "flex min-h-11 items-center rounded-lg text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-secondary aria-[current=page]:font-semibold aria-[current=page]:text-secondary-foreground aria-[current=page]:hover:bg-secondary-hover aria-[current=page]:hover:text-secondary-foreground",
            collapsed ? "size-11 self-center justify-center" : "w-full gap-3 px-3",
          )}
          aria-label="前端资产"
          onClick={onNavigate}
        >
          <Box className="size-5 shrink-0" aria-hidden="true" />
          {!collapsed && <span>前端资产</span>}
        </NavLink>
      </Tooltip>
    </nav>
  )
}
