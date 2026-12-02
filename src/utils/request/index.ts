import { RequestError } from "./error"
import { appendParams, createBody, getErrorMessage, joinBaseUrl, parseResponse } from "./helpers"

import type { RequestClient, RequestConfig } from "./types"

export { RequestError } from "./error"
export type { RequestClient, RequestConfig, RequestParams, RequestQueryValue } from "./types"

/** 发起 HTTP 请求并返回解析后的响应数据。 */
export const sendRequest = async <T>(
  url: string,
  method: "GET" | "POST",
  config: RequestConfig = {},
  data?: unknown,
): Promise<T> => {
  const { headers: initialHeaders, params, ...init } = config
  const headers = new Headers(initialHeaders)
  const body = createBody(data, headers)
  const response = await fetch(appendParams(joinBaseUrl(url), params), {
    ...init,
    body,
    headers,
    method,
  })
  const responseData = await parseResponse(response)

  if (!response.ok) {
    throw new RequestError(getErrorMessage(responseData, response), response.status, responseData)
  }

  return responseData as T
}

/** 发起 GET 请求。 */
export const get = <T>(url: string, config?: RequestConfig): Promise<T> => {
  return sendRequest<T>(url, "GET", config)
}

/** 发起 POST 请求。 */
export const post = <T>(url: string, data?: unknown, config?: RequestConfig): Promise<T> => {
  return sendRequest<T>(url, "POST", config, data)
}

/** 基于 fetch 的 HTTP 请求客户端。 */
export const request: RequestClient = {
  get,
  post,
}
