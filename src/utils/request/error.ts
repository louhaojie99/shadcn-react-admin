/** 请求失败时抛出的错误。 */
export class RequestError extends Error {
  /** HTTP 状态码。 */
  readonly status: number

  /** 服务端返回的数据。 */
  readonly data: unknown

  constructor(message: string, status: number, data: unknown) {
    super(message)
    this.name = "RequestError"
    this.status = status
    this.data = data
  }
}
