/** 查询参数支持的基础值。 */
export type RequestQueryValue = string | number | boolean

/** 请求查询参数。 */
export type RequestParams = Record<
  string,
  RequestQueryValue | readonly RequestQueryValue[] | null | undefined
>

/** 通用请求配置。 */
export interface RequestConfig extends Omit<RequestInit, "body" | "method"> {
  /** URL 查询参数。 */
  params?: RequestParams
}

/** 基于 fetch 的请求客户端。 */
export interface RequestClient {
  /** 发起 GET 请求。 */
  get: <T>(url: string, config?: RequestConfig) => Promise<T>
  /** 发起 POST 请求。 */
  post: <T>(url: string, data?: unknown, config?: RequestConfig) => Promise<T>
}
