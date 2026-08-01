import { useState, useEffect } from 'react'

// Works exactly like useState, but reads its initial value from localStorage
// and writes back to it on every change — so data survives page refreshes.
// `initialValue` can be a value or a function (lazy init), same as useState.
export default function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      if (saved !== null) return JSON.parse(saved)
    } catch {
      // ignore corrupted storage and fall through to the default
    }
    return typeof initialValue === 'function' ? initialValue() : initialValue
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage full or unavailable — fail silently, app still works in-memory
    }
  }, [key, value])

  return [value, setValue]
}
