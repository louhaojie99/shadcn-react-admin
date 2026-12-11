import { Outlet, useLocation } from "react-router"
import { ErrorBoundary } from "@/components/ErrorBoundary"
import { useLocalStorageState } from "@/hooks/ahooks"
import { cn } from "@/utils/cn"
import { Aside } from "./Aside"
import { Header } from "./Header"

export const Layout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorageState(
    "react-admin.sidebar.collapsed",
    {
      defaultValue: false,
    },
  )
  const collapsed = sidebarCollapsed === true
  const { pathname } = useLocation()

  return (
    <div className="min-h-svh bg-[#f1f3f6]">
      <Aside collapsed={collapsed} onCollapsedChange={setSidebarCollapsed} />
      <div
        className={cn(
          "min-w-0 transition-[padding] duration-200",
          collapsed ? "lg:pl-20" : "lg:pl-58",
        )}
      >
        <Header />
        <main className="flex min-h-[calc(100svh-4rem)] flex-col" aria-label="主内容">
          <ErrorBoundary key={pathname}>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>
    </div>
  )
}
