import { Outlet, useLocation } from "react-router"
import { ErrorBoundary } from "@/components/ErrorBoundary"
import { TableBorderContext } from "@/components/ui"
import { useLocalStorageState } from "ahooks"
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
  const [storedTableBorder, setStoredTableBorder] = useLocalStorageState<unknown>(
    "react-admin.table.bordered",
    { defaultValue: false },
  )
  const tableBordered = storedTableBorder === true
  const collapsed = sidebarCollapsed === true
  const { pathname } = useLocation()

  return (
    <TableBorderContext.Provider value={tableBordered}>
      <div className="min-h-svh bg-[#f1f3f6]">
        <Aside collapsed={collapsed} onCollapsedChange={setSidebarCollapsed} />
        <div
          className={cn(
            "min-w-0 motion-safe:transition-[padding] motion-safe:duration-200",
            collapsed ? "lg:pl-18" : "lg:pl-54",
          )}
        >
          <Header tableBordered={tableBordered} onTableBorderChange={setStoredTableBorder} />
          <main className="flex min-h-[calc(100svh-3.5rem)] flex-col" aria-label="主内容">
            <ErrorBoundary key={pathname}>
              <Outlet />
            </ErrorBoundary>
          </main>
        </div>
      </div>
    </TableBorderContext.Provider>
  )
}
