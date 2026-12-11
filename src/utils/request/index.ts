import { RequestError } from "./error"
import { appendParams, createBody, getErrorMessage, joinBaseUrl, parseResponse } from "./helper"

import type { RequestClient, RequestConfig, RequestMethod } from "./types"

export { RequestError } from "./error"
export type {
  RequestClient,
  RequestConfig,
  RequestMethod,
  RequestParams,
  RequestQueryValue,
} from "./types"

/** 发起 HTTP 请求，统一处理非成功响应。 */
const fetchResponse = async (
  url: string,
  method: RequestMethod,
  config: RequestConfig = {},
  data?: unknown,
): Promise<Response> => {
  const { headers: initialHeaders, params, transport = fetch, ...init } = config
  const headers = new Headers(initialHeaders)
  const body = createBody(data, headers)
  const response = await transport(appendParams(joinBaseUrl(url), params), {
    ...init,
    body,
    headers,
    method,
  })
  if (!response.ok) {
    const responseData = await parseResponse(response)
    throw new RequestError(getErrorMessage(responseData, response), response.status, responseData)
  }

  return response
}

/** 发起 HTTP 请求并返回解析后的响应数据。 */
export const sendRequest = async <T>(
  url: string,
  method: RequestMethod,
  config: RequestConfig = {},
  data?: unknown,
): Promise<T> => {
  return (await parseResponse(await fetchResponse(url, method, config, data))) as T
}

/** 发起 GET 请求。 */
export const get = <T>(url: string, config?: RequestConfig): Promise<T> => {
  return sendRequest<T>(url, "GET", config)
}

/** 发起 POST 请求。 */
export const post = <T>(url: string, data?: unknown, config?: RequestConfig): Promise<T> => {
  return sendRequest<T>(url, "POST", config, data)
}

/** 发起 PUT 请求。 */
export const put = <T>(url: string, data?: unknown, config?: RequestConfig): Promise<T> => {
  return sendRequest<T>(url, "PUT", config, data)
}

/** 发起 PATCH 请求。 */
export const patch = <T>(url: string, data?: unknown, config?: RequestConfig): Promise<T> => {
  return sendRequest<T>(url, "PATCH", config, data)
}

/** 发起 DELETE 请求，可按接口约定传入请求体。 */
export const remove = <T>(url: string, config?: RequestConfig, data?: unknown): Promise<T> => {
  return sendRequest<T>(url, "DELETE", config, data)
}

/** 发起 GET 请求并读取二进制响应。 */
export const getBlob = async (url: string, config?: RequestConfig): Promise<Blob> => {
  return (await fetchResponse(url, "GET", config)).blob()
}

/** 基于 fetch 的 HTTP 请求客户端。 */
export const request: RequestClient = {
  get,
  post,
  put,
  patch,
  delete: remove,
  getBlob,
}
