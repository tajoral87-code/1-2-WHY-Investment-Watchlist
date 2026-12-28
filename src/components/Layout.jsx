import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

import Header from './Header'
import { useAuth } from '../hooks/useAuth'
import { useTheme } from '../hooks/useTheme'

export default function Layout() {
  const { user, logout } = useAuth()
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const [error, setError] = useState('')

  async function handleLogout() {
    setError('')

    try {
      await logout()
      navigate('/', { replace: true })
    } catch (err) {
      setError(`로그아웃 실패: ${err.message}`)
    }
  }

  return (
    <div className="app-layout">
      <Header
        title="WHY Investment Watchlist"
        user={user}
        onLogout={handleLogout}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="main-content">
        {error && (
          <p className="field-error" role="alert">
            {error}
          </p>
        )}

        <Outlet />
      </main>

      <footer className="site-footer">
        WHY Lab · Investment Watchlist
      </footer>
    </div>
  )
}