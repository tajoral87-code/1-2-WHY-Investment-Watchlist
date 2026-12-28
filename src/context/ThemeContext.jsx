import { useEffect, useState } from 'react'
import { ThemeContext } from '../hooks/useTheme'

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('why-theme')

    if (saved === 'light' || saved === 'dark') {
      return saved
    }

    return window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('why-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(previous =>
      previous === 'dark' ? 'light' : 'dark'
    )
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}