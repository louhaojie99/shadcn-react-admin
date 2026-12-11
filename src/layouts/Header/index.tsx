import { useState, type FC } from "react"
import { Menu } from "lucide-react"
import { Button, Drawer } from "@/components/ui"
import { Brand } from "../Brand"
import { Navigation } from "../Navigation"
import { AccountMenu } from "./components/AccountMenu"

export type HeaderProps = {
  /** 表格默认是否展示边框。 */
  tableBordered: boolean
  /** 更新表格的默认边框。 */
  onTableBorderChange: (bordered: boolean) => void
}

export const Header: FC<HeaderProps> = (props) => {
  const { tableBordered, onTableBorderChange } = props
  const [navigationOpen, setNavigationOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center border-b bg-sidebar px-4 sm:px-6">
      <div className="mr-3 lg:hidden">
        <Drawer
          open={navigationOpen}
          onOpenChange={setNavigationOpen}
          side="left"
          title={<Brand />}
          description="管理后台导航"
          className="w-72 gap-0 border-sidebar-border bg-sidebar p-0 [&>div:first-child]:p-4"
          trigger={
            <Button type="button" variant="ghost" size="icon" aria-label="打开导航菜单">
              <Menu />
            </Button>
          }
        >
          <div className="flex-1 border-t px-3 py-4">
            <Navigation onNavigate={() => setNavigationOpen(false)} />
          </div>
        </Drawer>
      </div>
      <div className="ml-auto">
        <AccountMenu tableBordered={tableBordered} onTableBorderChange={onTableBorderChange} />
      </div>
    </header>
  )
}
