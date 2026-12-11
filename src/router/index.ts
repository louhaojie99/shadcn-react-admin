import { createBrowserRouter } from "react-router"
import { RouteErrorBoundary } from "@/components/ErrorBoundary/RouteErrorBoundary"
import { Layout } from "@/layouts"
import { Example } from "@/pages/Example"
import { FrontendAssets } from "@/pages/FrontendAssets"
import { Login } from "@/pages/Login"
import { NotFound } from "@/pages/NotFound"
import { loginAction, loginLoader } from "./routes/login"
import { logoutAction, workspaceIndexLoader, workspaceLoader } from "./routes/workspace"

/** 应用路由实例。 */
export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    ErrorBoundary: RouteErrorBoundary,
    loader: workspaceLoader,
    action: logoutAction,
    children: [
      {
        index: true,
        loader: workspaceIndexLoader,
      },
      {
        path: "workspace/components",
        Component: FrontendAssets,
      },
      {
        path: "workspace/example",
        Component: Example,
      },
    ],
  },
  {
    path: "/login",
    Component: Login,
    ErrorBoundary: RouteErrorBoundary,
    loader: loginLoader,
    action: loginAction,
  },
  {
    path: "*",
    Component: NotFound,
    ErrorBoundary: RouteErrorBoundary,
  },
])
