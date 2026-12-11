import type { MaybeArray } from "@/types"

/** 查询参数支持的基础值。 */
export type RequestQueryValue = string | number | boolean

/** 请求查询参数。 */
export type RequestParams = Record<string, MaybeArray<RequestQueryValue> | null | undefined>

/** 通用请求配置。 */
export interface RequestConfig extends Omit<RequestInit, "body" | "method"> {
  /** URL 查询参数。 */
  params?: RequestParams
  /** 用于本地 Mock 等场景的 fetch 实现，默认使用浏览器 fetch。 */
  transport?: typeof fetch
}

/** 请求客户端支持的 HTTP 方法。 */
export type RequestMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE"

/** 基于 fetch 的请求客户端。 */
export interface RequestClient {
  /** 发起 GET 请求。 */
  get: <T>(url: string, config?: RequestConfig) => Promise<T>
  /** 发起 POST 请求。 */
  post: <T>(url: string, data?: unknown, config?: RequestConfig) => Promise<T>
  /** 发起 PUT 请求。 */
  put: <T>(url: string, data?: unknown, config?: RequestConfig) => Promise<T>
  /** 发起 PATCH 请求。 */
  patch: <T>(url: string, data?: unknown, config?: RequestConfig) => Promise<T>
  /** 发起 DELETE 请求，可按接口约定传入请求体。 */
  delete: <T>(url: string, config?: RequestConfig, data?: unknown) => Promise<T>
  /** 发起 GET 请求并读取二进制响应。 */
  getBlob: (url: string, config?: RequestConfig) => Promise<Blob>
}
