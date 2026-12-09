/* Управляемое поле формы с выводом ошибки под инпутом.
   Используется в OrderPage; alert() для сообщений не применяется. */

export default function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
  textarea = false,
  hint,
}) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;

  const commonProps = {
    id,
    name,
    value,
    placeholder,
    className: `field__input${error ? " field__input--invalid" : ""}`,
    onChange: (event) => onChange(name, event.target.value),
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div className="field">
      <label className="field__label" htmlFor={id}>
        {label}
      </label>
      {textarea ? (
        <textarea rows="4" {...commonProps} />
      ) : (
        <input type={type} autoComplete={autoComplete} {...commonProps} />
      )}
      {hint && <p className="field__hint">{hint}</p>}
      {error && (
        <p className="field__error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
