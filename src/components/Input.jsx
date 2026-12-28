export default function Input({
  label,
  name,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  error,
  required = false,
  ...rest
}) {
  return (
    <div className="form-field">
      <label htmlFor={name}>
        {label}{required && ' *'}
      </label>

      <input
        {...rest}
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
      />

      {error && (
        <small id={`${name}-error`} className="field-error">
          {error}
        </small>
      )}
    </div>
  )
}