import { sleep } from "@/utils/sleep"
import type * as ApiTypes from "./types"

/** 演示账号信息。 */
export const demoAccount: ApiTypes.DemoAccount = { username: "admin", password: "admin" }

/** 演示用户信息。 */
const demoUserInfo: ApiTypes.UserInfo = {
  username: demoAccount.username,
  displayName: "管理员",
}

/** 使用账号密码登录并返回用户信息。 */
export const login = async (data: ApiTypes.LoginData): Promise<ApiTypes.UserInfo> => {
  await sleep(350)
  if (data.username.trim() !== demoAccount.username || data.password !== demoAccount.password) {
    throw new Error("登录名或密码不正确，请重新输入。")
  }
  return { ...demoUserInfo }
}
