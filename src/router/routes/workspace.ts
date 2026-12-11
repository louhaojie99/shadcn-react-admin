import { redirect, replace } from "react-router"
import { isSignedIn, logout } from "@/services/auth"

/** 未登录时跳转到登录页。 */
export const workspaceLoader = (): Response | null => {
  return isSignedIn() ? null : redirect("/login")
}

/** 默认进入前端资产页。 */
export const workspaceIndexLoader = (): Response => {
  return replace("/workspace/components")
}

/** 退出当前账号。 */
export const logoutAction = (): Response => {
  logout()
  return redirect("/login")
}
