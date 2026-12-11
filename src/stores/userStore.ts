import { create } from "zustand"
import { demoUserInfo } from "@/services/auth"
import type { UserInfo } from "@/services/types"
import { jsonParse } from "@/utils/json"

const SESSION_KEY = "react-admin.auth.session"

/** 用户会话状态及其操作。 */
export interface UserStore {
  /** 当前登录用户信息，null 表示未登录。 */
  userInfo: UserInfo | null
  /** 保存登录成功后的用户信息及会话。 */
  setSession: (userInfo: UserInfo, remember: boolean) => void
  /** 从浏览器恢复会话并返回是否已登录，供路由守卫使用。 */
  restoreSession: () => boolean
  /** 清除当前用户信息和登录会话。 */
  clearSession: () => void
}

/** 读取并校验已保存的用户信息，兼容旧版演示登录标记。 */
const readStoredUser = (storage: Storage): UserInfo | null => {
  const value = storage.getItem(SESSION_KEY)
  if (value === "signed-in") {
    return { ...demoUserInfo }
  }

  const userInfo = jsonParse<unknown>(value, null)
  if (
    typeof userInfo !== "object" ||
    userInfo === null ||
    !("username" in userInfo) ||
    typeof userInfo.username !== "string" ||
    !("displayName" in userInfo) ||
    typeof userInfo.displayName !== "string"
  ) {
    return null
  }

  return { username: userInfo.username, displayName: userInfo.displayName }
}

/** 优先恢复当前标签页的会话，其次恢复保持登录的会话。 */
const readSession = (): UserInfo | null => {
  return readStoredUser(sessionStorage) ?? readStoredUser(localStorage)
}

/**
 * 【公共全局状态模版】
 * 同类 store 可参考此写法，定义状态与操作的 TS 类型，使用 create<Store>() 创建并导出 useXxxStore。
 * 在操作中使用 set 统一更新状态，组件使用 selector 按需订阅，例如 useUserStore((state) => state.userInfo)。
 * 路由等非 React 组件代码可通过 useUserStore.getState() 读取状态或调用操作。
 * 登录态通过 userInfo !== null 派生，刷新恢复及会话清理由 store 统一管理。
 */
export const useUserStore = create<UserStore>()((set) => ({
  userInfo: null,

  setSession: (userInfo, remember) => {
    const storage = remember ? localStorage : sessionStorage
    const otherStorage = remember ? sessionStorage : localStorage
    storage.setItem(SESSION_KEY, JSON.stringify(userInfo))
    otherStorage.removeItem(SESSION_KEY)
    set({ userInfo })
  },

  restoreSession: () => {
    const userInfo = readSession()
    set({ userInfo })
    return userInfo !== null
  },

  clearSession: () => {
    sessionStorage.removeItem(SESSION_KEY)
    localStorage.removeItem(SESSION_KEY)
    set({ userInfo: null })
  },
}))
