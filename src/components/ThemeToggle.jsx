import { useEffect, useState } from 'react'

const KEY = 'gn-theme'

export default function ThemeToggle() {
  // Dark is the default; the visitor's choice is remembered on their device.
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem(KEY) === 'light'
    } catch {
      return false
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    try {
      localStorage.setItem(KEY, light ? 'light' : 'dark')
    } catch {
      // private browsing: the choice just isn't remembered
    }
  }, [light])

  const label = light ? 'Switch to dark mode' : 'Switch to light mode'
  return (
    <button type="button" className="theme-toggle" onClick={() => setLight(!light)} aria-label={label} title={label}>
      {light ? '🌙' : '☀️'}
    </button>
  )
}
