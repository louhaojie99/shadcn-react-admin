import type { FC } from "react"
import { Box } from "lucide-react"
import { NavLink } from "react-router"
import { cn } from "@/utils/lib/cn"

export type NavigationProps = {
  /** 是否以收起状态显示导航。 */
  collapsed?: boolean
  /** 完成导航后的回调。 */
  onNavigate?: () => void
}

export const Navigation: FC<NavigationProps> = (props) => {
  const { collapsed = false, onNavigate } = props

  if (collapsed) {
    return (
      <nav className="w-full" aria-label="主导航">
        <NavLink
          to="/src/components"
          className={({ isActive }) =>
            cn(
              "flex size-10 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground",
              isActive && "bg-secondary text-secondary-foreground",
            )
          }
          aria-label="前端资产"
          title="前端资产"
          onClick={onNavigate}
        >
          <Box className="size-4" aria-hidden="true" />
        </NavLink>
      </nav>
    )
  }

  return (
    <nav className="w-full" aria-label="主导航">
      <NavLink
        to="/src/components"
        className={({ isActive }) =>
          cn(
            "flex min-h-10 w-full items-center gap-3 rounded-md px-3 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground",
            isActive && "bg-secondary font-medium text-secondary-foreground",
          )
        }
        onClick={onNavigate}
      >
        <Box className="size-4" aria-hidden="true" />
        <span>前端资产</span>
      </NavLink>
    </nav>
  )
}
