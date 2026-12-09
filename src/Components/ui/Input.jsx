import { forwardRef } from 'react';

const Input = forwardRef(({
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error,
  disabled = false,
  required = false,
  className = '',
  id,
  name,
  ...props
}, ref) => {
  const inputId = id || name;

  return (
    <div className={className}>
      {label && (
        <label htmlFor={inputId} className="font-label text-label-md text-primary-navy mb-1.5 block">
          {label}
          {required && <span className="text-error-red ml-1" aria-hidden="true">*</span>}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`w-full px-3 py-2 rounded bg-pure-white border text-body-sm text-primary-navy ${
          error
            ? 'border-error-red focus:border-error-red focus:ring-1 focus:ring-error-red'
            : 'border-border-subtle focus:border-primary-blue focus:ring-1 focus:ring-primary-blue'
        } ${disabled ? 'bg-surface-muted cursor-not-allowed' : 'hover:border-primary-blue/50'} transition-colors duration-state-change`}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="mt-1 text-body-sm text-error-red" role="alert">
          {error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;