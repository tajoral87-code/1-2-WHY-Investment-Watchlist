import { useState } from 'react'
import {
  Link,
  Navigate,
  useNavigate,
  useLocation
} from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'
import Input from '../components/Input'
import Button from '../components/Button'
import Loading from '../components/Loading'

export default function LoginPage() {
  const { user, loading, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const destination = location.state?.from || '/stocks'

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting) return

    const nextErrors = {}

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = '올바른 이메일을 입력하세요.'
    }

    if (!password) {
      nextErrors.password = '비밀번호를 입력하세요.'
    }

    setErrors(nextErrors)
    setError('')

    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)

    try {
      await login(email.trim(), password)
      navigate(destination, { replace: true })
    } catch (err) {
      setError(
        `로그인에 실패했습니다. ${err.message}`
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Loading />

  if (user) {
    return <Navigate to={destination} replace />
  }

  return (
    <section className="auth-page">
      <h1>로그인</h1>
      <p>나만의 투자 관심 종목을 관리하세요.</p>

      <form onSubmit={handleSubmit} noValidate>
        <fieldset disabled={submitting}>
          <Input
            label="이메일"
            name="email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            error={errors.email}
            autoComplete="email"
            required
          />

          <Input
            label="비밀번호"
            name="password"
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            error={errors.password}
            autoComplete="current-password"
            required
          />

          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" disabled={submitting}>
            {submitting ? '로그인 중...' : '로그인'}
          </Button>
        </fieldset>
      </form>

      <p>
        계정이 없으신가요?{' '}
        <Link to="/signup">회원가입</Link>
      </p>
    </section>
  )
}