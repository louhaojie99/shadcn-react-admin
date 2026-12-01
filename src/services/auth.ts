import { sleep } from "@/utils/lib/sleep"
import type * as ApiTypes from "./types"

const DEMO: ApiTypes.DemoAccount = { username: "admin", password: "admin" }
const SESSION = "react-admin.auth.session"

/** 演示账号信息。 */
export const demoAccount: ApiTypes.DemoAccount = {
  username: DEMO.username,
  password: DEMO.password,
}

/** 判断用户是否已登录。 */
export const isSignedIn = (): boolean => {
  return [sessionStorage, localStorage].some((storage) => storage.getItem(SESSION) !== null)
}

/** 清除用户登录状态。 */
export const logout = (): void => {
  sessionStorage.removeItem(SESSION)
  localStorage.removeItem(SESSION)
}

/** 使用账号密码登录。 */
export const login = async (data: ApiTypes.LoginData): Promise<void> => {
  await sleep(350)
  if (data.username.trim() !== DEMO.username || data.password !== DEMO.password) {
    throw new Error("登录名或密码不正确，请重新输入。")
  }
  logout()
  const storage = data.remember ? localStorage : sessionStorage
  storage.setItem(SESSION, "signed-in")
}
