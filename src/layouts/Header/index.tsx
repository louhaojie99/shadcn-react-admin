import { useState } from "react"
import { Form } from "react-router"
import { ChevronDown, LogOut, Menu } from "lucide-react"
import { Button, Drawer, Popover, PopoverContent, PopoverTrigger } from "@/components/ui"
import { Brand } from "../Brand"
import { Navigation } from "../Navigation"

export const AccountMenu = () => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          className="h-10 rounded-full px-2 sm:px-3"
          aria-label="打开账号菜单"
        >
          <span className="flex size-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
            A
          </span>
          <span className="hidden text-left sm:block">
            <span className="block text-[13px] leading-4 font-medium">管理员</span>
            <span className="block text-xs leading-4 text-muted-foreground">admin</span>
          </span>
          <ChevronDown className="size-4 text-muted-foreground" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-56 p-2">
        <div className="border-b px-2 py-2.5">
          <p className="text-sm font-medium">管理员</p>
          <p className="text-xs text-muted-foreground">admin</p>
        </div>
        <Form method="post" className="pt-1">
          <Button
            type="submit"
            variant="ghost"
            className="min-h-10 w-full justify-start px-2 font-normal focus-visible:bg-accent has-[>svg]:px-2"
          >
            <LogOut className="size-4" />
            退出登录
          </Button>
        </Form>
      </PopoverContent>
    </Popover>
  )
}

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
