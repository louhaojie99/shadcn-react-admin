import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/** 合并类名并处理 Tailwind 样式冲突。 */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs))
