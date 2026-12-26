import { useEffect, useState } from 'react'

const KEY = 'gn-theme'

export default function ThemeToggle({ storageKey = KEY, defaultLight = false }) {
  // The choice is remembered on this device; the public site and admin keep their own.
  const [light, setLight] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? saved === 'light' : defaultLight
    } catch {
      return defaultLight
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    try {
      localStorage.setItem(storageKey, light ? 'light' : 'dark')
    } catch {
      // private browsing: the choice just isn't remembered
    }
  }, [light, storageKey])

  const label = light ? 'Switch to dark mode' : 'Switch to light mode'
  return (
    <button type="button" className="theme-toggle" onClick={() => setLight(!light)} aria-label={label} title={label}>
      {light ? '🌙' : '☀️'}
    </button>
  )
}
