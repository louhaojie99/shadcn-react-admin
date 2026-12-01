/** 演示账号信息。 */
export interface DemoAccount {
  /** 登录名。 */
  username: string
  /** 登录密码。 */
  password: string
}

/** 登录请求数据。 */
export interface LoginData {
  /** 登录名。 */
  username: string
  /** 登录密码。 */
  password: string
  /** 是否保持登录状态。 */
  remember: boolean
}
