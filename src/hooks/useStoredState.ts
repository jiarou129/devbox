import { useEffect, useState } from 'react'

/**
 * 与 localStorage 同步的 useState。
 * 用于"记住每个工具上次输入"，刷新 / 重开浏览器后恢复。
 */
export function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw !== null ? (JSON.parse(raw) as T) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* 忽略隐私模式 / 配额异常 */
    }
  }, [key, value])

  return [value, setValue] as const
}
