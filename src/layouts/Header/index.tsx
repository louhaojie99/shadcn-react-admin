import { useState } from "react"
import { Menu } from "lucide-react"
import { Button, Drawer } from "@/components/ui"
import { Brand } from "../Brand"
import { Navigation } from "../Navigation"
import { AccountMenu } from "./components/AccountMenu"

export const Header = () => {
  const [navigationOpen, setNavigationOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center border-b bg-[#f8f9fb] px-4 sm:px-6">
      <div className="mr-3 lg:hidden">
        <Drawer
          open={navigationOpen}
          onOpenChange={setNavigationOpen}
          side="left"
          title={<Brand />}
          description="管理后台导航"
          className="w-72 gap-0 bg-[#f8f9fb] p-0 [&>div:first-child]:p-4"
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
        <AccountMenu />
      </div>
    </header>
  )
}
