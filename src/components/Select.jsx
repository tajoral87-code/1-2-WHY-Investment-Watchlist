export default function Select({
  label,
  name,
  value,
  options,
  onChange,
  error,
  required = false
}) {
  return (
    <div className="form-field">
      <label htmlFor={name}>
        {label}{required && ' *'}
      </label>

      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      {error && (
        <small id={`${name}-error`} className="field-error">
          {error}
        </small>
      )}
    </div>
  )
}