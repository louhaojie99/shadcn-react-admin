/** 可使用任意属性名的对象类型，属性值在读取前须缩小类型。 */
export type AnyObject = Record<PropertyKey, unknown>

/** 支持单个值或只读数组的输入类型。 */
export type MaybeArray<T> = T | readonly T[]

/** 支持同步值或可等待异步值的返回类型。 */
export type Awaitable<T> = T | PromiseLike<T>
