import { redirect, replace } from "react-router"
import { useUserStore } from "@/stores/userStore"

/** 未登录时跳转到登录页。 */
export const workspaceLoader = (): Response | null => {
  return useUserStore.getState().restoreSession() ? null : redirect("/login")
}

/** 默认进入前端资产页。 */
export const workspaceIndexLoader = (): Response => {
  return replace("/workspace/components")
}

/** 退出当前账号。 */
export const logoutAction = (): Response => {
  useUserStore.getState().clearSession()
  return redirect("/login")
}
