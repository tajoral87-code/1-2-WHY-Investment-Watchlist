import { useState } from 'react'
import Input from './Input'
import Select from './Select'
import Button from './Button'

const defaults = {
  name: '',
  ticker: '',
  market: '미국',
  sector: '',
  status: '관심',
  thesis: '',
  risk: '',
  target_price: '',
  currency: 'USD',
  notes: ''
}

const makeOptions = values =>
  values.map(value => ({
    value,
    label: value
  }))

export default function StockForm({
  initialValues = {},
  onSubmit,
  onCancel,
  submitLabel = '저장하기'
}) {
  const [form, setForm] = useState(() =>
    Object.fromEntries(
      Object.entries(defaults).map(([key, value]) => [
        key,
        initialValues[key] ?? value
      ])
    )
  )

  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value,
      ...(name === 'market'
        ? { currency: value === '한국' ? 'KRW' : 'USD' }
        : {})
    }))

    setErrors(previous => ({
      ...previous,
      [name]: ''
    }))

    setSubmitError('')
  }

  function validate() {
    const nextErrors = {}

    const requiredFields = {
      name: '기업명을 입력하세요.',
      ticker: '종목 코드를 입력하세요.',
      sector: '산업 분야를 입력하세요.',
      thesis: '투자 근거를 입력하세요.'
    }

    Object.entries(requiredFields).forEach(
      ([key, message]) => {
        if (!String(form[key]).trim()) {
          nextErrors[key] = message
        }
      }
    )

    if (
      form.target_price !== '' &&
      (
        !Number.isFinite(Number(form.target_price)) ||
        Number(form.target_price) <= 0
      )
    ) {
      nextErrors.target_price =
        '목표 매수가는 0보다 커야 합니다.'
    }

    setErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (submitting || !validate()) return

    setSubmitting(true)
    setSubmitError('')

    try {
      await onSubmit({
        ...form,
        name: form.name.trim(),
        ticker: form.ticker.trim().toUpperCase(),
        sector: form.sector.trim(),
        thesis: form.thesis.trim(),
        risk: form.risk.trim(),
        notes: form.notes.trim(),
        target_price:
          form.target_price === ''
            ? null
            : Number(form.target_price)
      })
    } catch (error) {
      setSubmitError(
        error.message || '저장에 실패했습니다.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  function renderTextarea(name, label, required = false) {
    return (
      <div className="form-field">
        <label htmlFor={name}>
          {label}{required && ' *'}
        </label>

        <textarea
          id={name}
          name={name}
          value={form[name]}
          onChange={handleChange}
          rows={4}
          aria-required={required}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={
            errors[name] ? `${name}-error` : undefined
          }
        />

        {errors[name] && (
          <small
            id={`${name}-error`}
            className="field-error"
          >
            {errors[name]}
          </small>
        )}
      </div>
    )
  }

  return (
    <form
      className="stock-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <fieldset disabled={submitting}>
        <Input
          label="기업명"
          name="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="예: IREN"
          required
        />

        <Input
          label="종목 코드"
          name="ticker"
          value={form.ticker}
          onChange={handleChange}
          error={errors.ticker}
          placeholder="예: IREN"
          required
        />

        <Select
          label="주식시장"
          name="market"
          value={form.market}
          options={makeOptions(['미국', '한국'])}
          onChange={handleChange}
          required
        />

        <Input
          label="산업 분야"
          name="sector"
          value={form.sector}
          onChange={handleChange}
          error={errors.sector}
          placeholder="예: AI 데이터센터"
          required
        />

        <Select
          label="투자 검토 상태"
          name="status"
          value={form.status}
          options={makeOptions([
            '관심',
            '매수 검토',
            '장기 추적',
            '보류'
          ])}
          onChange={handleChange}
        />

        {renderTextarea('thesis', '핵심 투자 근거', true)}

        {renderTextarea('risk', '투자 위험 요소')}

        <Input
          label="목표 매수가"
          name="target_price"
          type="number"
          value={form.target_price}
          onChange={handleChange}
          error={errors.target_price}
          min="0"
          step="0.0001"
        />

        <Select
          label="통화"
          name="currency"
          value={form.currency}
          options={makeOptions(['USD', 'KRW'])}
          onChange={handleChange}
        />

        {renderTextarea('notes', '추가 메모')}

        {submitError && (
          <p className="field-error" role="alert">
            {submitError}
          </p>
        )}

        <div className="button-group">
          <Button
            variant="secondary"
            onClick={onCancel}
          >
            취소
          </Button>

          <Button
            type="submit"
            disabled={submitting}
          >
            {submitting ? '저장 중...' : submitLabel}
          </Button>
        </div>
      </fieldset>
    </form>
  )
}