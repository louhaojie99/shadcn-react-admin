import { DefaultErrorBoundary } from "./DefaultErrorBoundary"

export const RouteErrorBoundary = () => {
  return (
    <div className="flex min-h-svh items-center justify-center bg-background">
      <DefaultErrorBoundary resetError={() => window.location.reload()} />
    </div>
  )
}
