import { useRef, useCallback } from 'react'

export default function useThrottle<T extends (...args: any[]) => void>(fn: T, wait = 300) {
  const lastCall = useRef<number | null>(null)
  const timeout = useRef<number | null>(null)
  const saved = useRef(fn)
  saved.current = fn

  return useCallback((...args: Parameters<T>) => {
    const now = Date.now()
    if (lastCall.current === null || now - lastCall.current >= wait) {
      lastCall.current = now
      saved.current(...args)
      return
    }
    if (timeout.current) {
      clearTimeout(timeout.current)
    }
    const remaining = wait - (now - lastCall.current)
    timeout.current = window.setTimeout(() => {
      lastCall.current = Date.now()
      saved.current(...args)
    }, remaining)
  }, [wait])
}