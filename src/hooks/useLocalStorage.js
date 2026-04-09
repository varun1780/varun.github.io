import { useEffect, useState } from 'react'

const canUseStorage = () => typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'

export default function useLocalStorage(key, initialValue) {
  const [state, setState] = useState(() => {
    if (!canUseStorage()) return initialValue

    try {
      const saved = window.localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    if (!canUseStorage()) return

    try {
      window.localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // no-op if storage is unavailable or full
    }
  }, [key, state])

  return [state, setState]
}
