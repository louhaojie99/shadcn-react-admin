import { useLayoutEffect, useRef, useState, type FC } from "react"
import { Form } from "react-router"
import { ChevronDown, LogOut, Palette } from "lucide-react"
import { Button, Popover, PopoverContent, PopoverTrigger } from "@/components/ui"
import { useLocalStorageState } from "@/hooks/ahooks"
import { useUserStore } from "@/stores/userStore"
import {
  componentPalettes,
  componentThemeStorageKey,
  defaultComponentPalette,
  getComponentThemeVariables,
  isSameComponentPalette,
  parseComponentPalette,
} from "../helpers/componentTheme"
import type { ComponentPalette } from "../helpers/componentTheme"
import { ThemeSettingsDrawer } from "./ThemeSettingsDrawer"

const accountActionClassName =
  "min-h-10 w-full justify-start px-2 font-normal focus-visible:bg-accent has-[>svg]:px-2"

export type AccountMenuProps = {
  /** 表格默认是否展示边框。 */
  tableBordered: boolean
  /** 更新表格的默认边框。 */
  onTableBorderChange: (bordered: boolean) => void
}

export const AccountMenu: FC<AccountMenuProps> = (props) => {
  const { tableBordered, onTableBorderChange } = props
  const userInfo = useUserStore((state) => state.userInfo)
  const [menuOpen, setMenuOpen] = useState(false)
  const [themeOpen, setThemeOpen] = useState(false)
  const accountTrigger = useRef<HTMLButtonElement>(null)
  const openingTheme = useRef(false)
  const [storedPalette, setStoredPalette] = useLocalStorageState<unknown>(componentThemeStorageKey)
  const customPalette = parseComponentPalette(storedPalette)
  const palette = customPalette ?? defaultComponentPalette
  const { primary, secondary, accent } = palette
  const paletteName =
    componentPalettes.find(({ colors }) => isSameComponentPalette(colors, palette))?.name ??
    "自定义"

  useLayoutEffect(() => {
    if (isSameComponentPalette({ primary, secondary, accent }, defaultComponentPalette)) return

    const style = document.documentElement.style
    const variables = Object.entries(getComponentThemeVariables({ primary, secondary, accent }))
    const previous = variables.map(([key]) => [key, style.getPropertyValue(key)] as const)
    variables.forEach(([key, value]) => style.setProperty(key, value))

    return () => {
      previous.forEach(([key, value]) => style.setProperty(key, value))
    }
  }, [primary, secondary, accent])

  const applyTheme = (nextPalette: ComponentPalette) => {
    setStoredPalette(
      isSameComponentPalette(nextPalette, defaultComponentPalette) ? undefined : nextPalette,
    )
    setThemeOpen(false)
  }

  if (!userInfo) return null

  return (
    <>
      <Popover open={menuOpen} onOpenChange={setMenuOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={accountTrigger}
            type="button"
            variant="ghost"
            className="h-10 rounded-full px-2 sm:px-3"
            aria-label="打开账号菜单"
          >
            <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              {userInfo.username.charAt(0).toUpperCase()}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-[13px] leading-4 font-medium">
                {userInfo.displayName}
              </span>
              <span className="block text-xs leading-4 text-muted-foreground">
                {userInfo.username}
              </span>
            </span>
            <ChevronDown className="size-4 text-muted-foreground" aria-hidden="true" />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="end"
          className="w-56 p-2"
          onCloseAutoFocus={(event) => {
            if (openingTheme.current) {
              event.preventDefault()
              openingTheme.current = false
            }
          }}
        >
          <div className="border-b px-2 py-2.5">
            <p className="text-sm font-medium">{userInfo.displayName}</p>
            <p className="text-xs text-muted-foreground">{userInfo.username}</p>
          </div>
          <div className="pt-1">
            <Button
              type="button"
              variant="ghost"
              className={accountActionClassName}
              aria-haspopup="dialog"
              onClick={() => {
                openingTheme.current = true
                setMenuOpen(false)
                setThemeOpen(true)
              }}
            >
              <Palette className="size-4" aria-hidden="true" />
              主题配置
              <span className="ml-auto text-xs text-muted-foreground">{paletteName}</span>
            </Button>
            <Form method="post">
              <Button type="submit" variant="ghost" className={accountActionClassName}>
                <LogOut className="size-4" aria-hidden="true" />
                退出登录
              </Button>
            </Form>
          </div>
        </PopoverContent>
      </Popover>

      <ThemeSettingsDrawer
        open={themeOpen}
        palette={palette}
        tableBordered={tableBordered}
        onTableBorderChange={onTableBorderChange}
        onOpenChange={setThemeOpen}
        onApply={applyTheme}
        onCloseAutoFocus={(event) => {
          event.preventDefault()
          accountTrigger.current?.focus()
        }}
      />
    </>
  )
}
