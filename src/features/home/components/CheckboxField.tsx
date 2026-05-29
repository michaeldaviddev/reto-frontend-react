type CheckboxFieldProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  error?: string
  label: string
}

export function CheckboxField({ checked, onChange, error, label }: CheckboxFieldProps) {
  const errorId = `error-${label.replace(/\s+/g, '-')}`

  return (
    <>
      <label className={`home__checkbox-row${error ? ' home__checkbox-row--error' : ''}`}>
        <input
          type="checkbox"
          className="home__checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={!!error}
          aria-describedby={error && errorId}
        />
        <span className="home__checkbox-label">{label}</span>
      </label>
      {error && (
        <p className="home__field-error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </>
  )
}
