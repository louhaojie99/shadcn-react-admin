import { Component } from "react"
import type { ErrorInfo, FC, ReactNode } from "react"
import { DefaultErrorBoundary } from "./DefaultErrorBoundary"

export type ErrorBoundaryProps = {
  /** 需要保护的子组件。 */
  children?: ReactNode
  /** 自定义降级界面，首次渲染时组件堆栈可能尚未收集。 */
  fallbackRender?: (
    error: unknown,
    errorInfo: ErrorInfo | null,
    resetError: () => void,
  ) => ReactNode
  /** 捕获到渲染错误时的回调。 */
  onError?: (error: unknown, errorInfo: ErrorInfo) => void
}

type ErrorBoundaryState = {
  hasError: boolean
  error: unknown
  errorInfo: ErrorInfo | null
}

const initialState: ErrorBoundaryState = { hasError: false, error: null, errorInfo: null }

class ErrorBoundaryInner extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state = initialState

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { hasError: true, error, errorInfo: null }
  }

  componentDidCatch(error: unknown, errorInfo: ErrorInfo): void {
    this.setState({ errorInfo })
    this.props.onError?.(error, errorInfo)
  }

  resetError = (): void => {
    this.setState(initialState)
  }

  render() {
    const { hasError, error, errorInfo } = this.state
    const { children, fallbackRender } = this.props

    if (!hasError) return children
    if (fallbackRender) return fallbackRender(error, errorInfo, this.resetError)

    return <DefaultErrorBoundary resetError={this.resetError} />
  }
}

export const ErrorBoundary: FC<ErrorBoundaryProps> = (props) => {
  return <ErrorBoundaryInner {...props} />
}
