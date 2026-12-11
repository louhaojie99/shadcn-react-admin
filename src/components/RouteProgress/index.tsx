import type { DataRouter } from "react-router"
import type { FC } from "react"
import { useRouteProgress } from "@/hooks/useRouteProgress"

export type RouteProgressProps = {
  /** 用于跟踪导航状态的路由实例。 */
  router: DataRouter
}

export const RouteProgress: FC<RouteProgressProps> = (props) => {
  const { router } = props
  const visible = useRouteProgress(router)

  if (!visible) return null

  return (
    <div
      role="progressbar"
      aria-label="正在加载页面"
      className="pointer-events-none fixed inset-x-0 top-0 z-60 h-0.75 overflow-hidden bg-primary/15"
    >
      <div className="h-full w-3/4 motion-safe:animate-in motion-safe:slide-in-from-left-full motion-safe:duration-700 motion-safe:ease-out">
        <div className="h-full w-full bg-primary motion-safe:animate-pulse" />
      </div>
    </div>
  )
}
