import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'
import Input from '../components/Input'
import Button from '../components/Button'
import Loading from '../components/Loading'

export default function SignupPage() {
  const { user, loading, signup } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting) return

    const nextErrors = {}

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = '올바른 이메일을 입력하세요.'
    }

    if (password.length < 8) {
      nextErrors.password = '비밀번호는 8자 이상이어야 합니다.'
    }

    if (password !== confirmPassword) {
      nextErrors.confirmPassword = '비밀번호가 일치하지 않습니다.'
    }

    setErrors(nextErrors)
    setError('')
    setSuccess('')

    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)

    try {
      const data = await signup(email.trim(), password)

      if (!data.session) {
        setSuccess(
          '가입 요청이 처리되었습니다. 이메일로 전송된 인증 링크를 확인하세요.'
        )
      }
    } catch (err) {
      setError(`회원가입에 실패했습니다. ${err.message}`)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Loading />

  if (user) return <Navigate to="/stocks" replace />

  return (
    <section className="auth-page">
      <h1>회원가입</h1>
      <p>WHY 투자 관심 종목 관리를 시작하세요.</p>

      <form onSubmit={handleSubmit} noValidate>
        <fieldset disabled={submitting || Boolean(success)}>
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
            autoComplete="new-password"
            required
          />

          <Input
            label="비밀번호 확인"
            name="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            error={errors.confirmPassword}
            autoComplete="new-password"
            required
          />

          {error && (
            <p className="field-error" role="alert">
              {error}
            </p>
          )}

          <Button type="submit" disabled={submitting}>
            {submitting ? '가입 처리 중...' : '회원가입'}
          </Button>
        </fieldset>
      </form>

      {success && (
        <p className="success-message" role="status">
          {success}
        </p>
      )}

      <p>
        이미 계정이 있으신가요?{' '}
        <Link to="/login">로그인</Link>
      </p>
    </section>
  )
}