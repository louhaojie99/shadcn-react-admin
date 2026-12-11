import { RouterProvider } from "react-router/dom"
import { ErrorBoundary } from "@/components/ErrorBoundary"
import { RouteProgress } from "@/components/RouteProgress"
import { Message, Notification, TooltipProvider } from "@/components/ui"
import { router } from "@/router"

export const App = () => {
  return (
    <TooltipProvider delayDuration={200}>
      <RouteProgress router={router} />
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
      <Message />
      <Notification />
    </TooltipProvider>
  )
}
