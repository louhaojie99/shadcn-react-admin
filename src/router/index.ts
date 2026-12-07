import { createBrowserRouter } from "react-router"
import { Layout } from "@/layouts"
import { FrontendAssets } from "@/pages/FrontendAssets"
import { Login } from "@/pages/Login"
import { loginAction, loginLoader } from "@/pages/Login/route"
import { NotFound } from "@/pages/NotFound"
import { Workspace } from "@/pages/Workspace"
import { logoutAction, workspaceLoader } from "@/pages/Workspace/route"

/** 应用路由实例。 */
export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    loader: workspaceLoader,
    action: logoutAction,
    children: [
      {
        index: true,
        Component: Workspace,
      },
      {
        path: "src/components",
        Component: FrontendAssets,
      },
    ],
  },
  {
    path: "/login",
    Component: Login,
    loader: loginLoader,
    action: loginAction,
  },
  {
    path: "*",
    Component: NotFound,
  },
])
