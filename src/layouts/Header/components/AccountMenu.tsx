import { useLayoutEffect, useRef, useState } from "react"
import { Form } from "react-router"
import { ChevronDown, LogOut, Palette } from "lucide-react"
import {
  Button,
  Modal,
  ModalContent,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui"
import { useLocalStorageState } from "@/hooks/ahooks"
import {
  componentPalettes,
  componentThemeStorageKey,
  defaultComponentPalette,
  getComponentThemeVariables,
  isSameComponentPalette,
  parseComponentPalette,
} from "../helpers/componentTheme"
import type { ComponentPalette } from "../helpers/componentTheme"
import { ComponentThemeForm } from "./ComponentThemeForm"

const accountActionClassName =
  "min-h-10 w-full justify-start px-2 font-normal focus-visible:bg-accent has-[>svg]:px-2"

export const AccountMenu = () => {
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
            <span className="flex size-7 items-center justify-center rounded-full bg-secondary text-xs font-semibold text-secondary-foreground">
              A
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-[13px] leading-4 font-medium">管理员</span>
              <span className="block text-xs leading-4 text-muted-foreground">admin</span>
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
            <p className="text-sm font-medium">管理员</p>
            <p className="text-xs text-muted-foreground">admin</p>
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
              组件主题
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

      <Modal open={themeOpen} onOpenChange={setThemeOpen}>
        <ModalContent
          className="max-h-[calc(100dvh-2rem)] grid-rows-[minmax(0,1fr)] gap-0 p-0 transition-none motion-reduce:animate-none"
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            accountTrigger.current?.focus()
          }}
        >
          <ComponentThemeForm palette={palette} onApply={applyTheme} />
        </ModalContent>
      </Modal>
    </>
  )
}
