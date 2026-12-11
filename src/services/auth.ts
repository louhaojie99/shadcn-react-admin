import { sleep } from "@/utils/sleep"
import type * as ApiTypes from "./types"

const DEMO: ApiTypes.DemoAccount = { username: "admin", password: "admin" }

/** 演示账号信息。 */
export const demoAccount: ApiTypes.DemoAccount = {
  username: DEMO.username,
  password: DEMO.password,
}

/** 演示用户信息。 */
export const demoUserInfo: ApiTypes.UserInfo = {
  username: DEMO.username,
  displayName: "管理员",
}

/** 使用账号密码登录并返回用户信息。 */
export const login = async (data: ApiTypes.LoginData): Promise<ApiTypes.UserInfo> => {
  await sleep(350)
  if (data.username.trim() !== DEMO.username || data.password !== DEMO.password) {
    throw new Error("登录名或密码不正确，请重新输入。")
  }
  return { ...demoUserInfo }
}
