import { useEffect, useState } from "react"
import type { DataRouter } from "react-router"

const showDelay = 150

/** 跟踪首屏及页面导航，超过短暂等待阈值时显示路由进度。 */
export const useRouteProgress = (router: DataRouter): boolean => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let timer: number | undefined

    const sync = ({ initialized, location, navigation }: DataRouter["state"]) => {
      const changingPage =
        navigation.state === "loading" &&
        (navigation.location.pathname !== location.pathname ||
          navigation.location.search !== location.search)

      if (initialized && !changingPage) {
        window.clearTimeout(timer)
        timer = undefined
        setVisible(false)
      } else if (timer === undefined) {
        timer = window.setTimeout(() => setVisible(true), showDelay)
      }
    }

    const unsubscribe = router.subscribe(sync)
    sync(router.state)

    return () => {
      unsubscribe()
      window.clearTimeout(timer)
    }
  }, [router])

  return visible
}
