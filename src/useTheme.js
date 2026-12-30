import { useEffect, useState } from 'react'

const STORAGE_KEY = 'portfolio-theme'

function hasSavedTheme() {
  try {
    return ['light', 'dark'].includes(localStorage.getItem(STORAGE_KEY))
  } catch {
    return false
  }
}

// The inline script in index.html sets data-theme before first paint; this hook takes over from there.
// The theme follows the system setting until the visitor uses the toggle.
export default function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    // Color of the browser bar on phones; both tags get the chosen theme, which can differ from the system
    const background = getComputedStyle(document.documentElement).getPropertyValue('--color-bg')
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.content = background
    })
  }, [theme])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const followSystem = () => {
      if (!hasSavedTheme()) setTheme(media.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', followSystem)
    return () => media.removeEventListener('change', followSystem)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage is blocked: the choice lasts until the page is closed
    }
    setTheme(next)
  }

  return { theme, toggleTheme }
}
