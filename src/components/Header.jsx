import { NavLink } from 'react-router-dom'
import Button from './Button'

export default function Header({
  title = 'WHY Investment Watchlist',
  user,
  onLogout,
  theme = 'light',
  onToggleTheme
}) {
  return (
    <header className="site-header">
      <NavLink to="/" className="brand">
        {title}
      </NavLink>

      <nav className="site-nav">
        <NavLink to="/" end>
          대시보드
        </NavLink>

        <NavLink to="/stocks" end>
          관심 종목
        </NavLink>

        <NavLink to="/stocks/new">
          종목 등록
        </NavLink>

        {user ? (
          <Button
            variant="secondary"
            onClick={onLogout}
          >
            로그아웃
          </Button>
        ) : (
          <>
            <NavLink to="/login">
              로그인
            </NavLink>

            <NavLink to="/signup">
              회원가입
            </NavLink>
          </>
        )}

        {onToggleTheme && (
          <Button
            variant="secondary"
            onClick={onToggleTheme}
          >
            {theme === 'dark' ? '☀ 라이트' : '☾ 다크'}
          </Button>
        )}
      </nav>
    </header>
  )
}