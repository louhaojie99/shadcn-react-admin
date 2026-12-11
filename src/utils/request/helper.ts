import type { RequestParams } from "./types"

const API_BASE_URL = import.meta.env.VITE_BASE_URL ?? ""

/** 拼接接口基础地址。 */
export const joinBaseUrl = (url: string): string => {
  if (!API_BASE_URL || /^[a-z][a-z\d+.-]*:/i.test(url)) {
    return url
  }

  return `${API_BASE_URL.replace(/\/$/, "")}/${url.replace(/^\//, "")}`
}

/** 将查询参数追加到请求地址。 */
export const appendParams = (url: string, params?: RequestParams): string => {
  if (!params) {
    return url
  }

  const searchParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value === null || value === undefined) {
      return
    }

    const values = Array.isArray(value) ? value : [value]
    values.forEach((item) => searchParams.append(key, String(item)))
  })

  const query = searchParams.toString()
  if (!query) {
    return url
  }

  const hashIndex = url.indexOf("#")
  const path = hashIndex === -1 ? url : url.slice(0, hashIndex)
  const hash = hashIndex === -1 ? "" : url.slice(hashIndex)
  const separator = path.includes("?") ? "&" : "?"

  return `${path}${separator}${query}${hash}`
}

/** 判断请求数据是否可直接作为 fetch 请求体。 */
export const isBodyInit = (data: unknown): data is BodyInit => {
  return (
    typeof data === "string" ||
    data instanceof Blob ||
    data instanceof FormData ||
    data instanceof URLSearchParams ||
    data instanceof ArrayBuffer
  )
}

/** 生成 fetch 请求体并补充必要请求头。 */
export const createBody = (data: unknown, headers: Headers): BodyInit | undefined => {
  if (data === undefined) {
    return undefined
  }

  if (isBodyInit(data)) {
    return data
  }

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json")
  }

  return JSON.stringify(data)
}

/** 解析服务端响应内容。 */
export const parseResponse = async (response: Response): Promise<unknown> => {
  if (response.status === 204) {
    return undefined
  }

  const text = await response.text()
  if (!text) {
    return undefined
  }

  const contentType = response.headers.get("Content-Type")?.split(";")[0]?.trim().toLowerCase()
  if (contentType !== "application/json" && !contentType?.endsWith("+json")) {
    return text
  }

  try {
    return JSON.parse(text)
  } catch (error) {
    if (response.ok) throw error

    // 保留代理或服务在异常响应中返回的原始内容及 HTTP 状态码。
    return text
  }
}

/** 从错误响应中提取提示信息。 */
export const getErrorMessage = (data: unknown, response: Response): string => {
  if (typeof data === "object" && data !== null && "message" in data) {
    const message = data.message
    if (typeof message === "string" && message) {
      return message
    }
  }

  return response.statusText || `请求失败（${response.status}）`
}
