import { forwardRef, isValidElement, cloneElement } from 'react';

const Button = forwardRef(({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  type = 'button',
  asChild = false,
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-label transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2';

  const variants = {
    primary: 'bg-primary-blue hover:bg-primary-blue-hover text-pure-white focus-visible:ring-primary-blue',
    secondary: 'bg-pure-white hover:bg-surface-muted text-primary-navy border border-border-subtle focus-visible:ring-primary-blue',
    success: 'bg-success-green hover:opacity-90 text-primary-navy focus-visible:ring-success-green',
    outline: 'bg-pure-white hover:bg-surface-muted text-primary-navy border border-border-subtle focus-visible:ring-primary-blue',
    ghost: 'bg-transparent hover:bg-surface-muted text-primary-navy focus-visible:ring-primary-blue',
    danger: 'bg-pure-white hover:bg-error-tint text-error-red border border-border-subtle focus-visible:ring-error-red',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-label-sm rounded',
    md: 'px-gutter-lg py-2.5 text-label-md rounded',
    lg: 'px-gutter-xl py-3 text-label-lg rounded',
    xl: 'px-gutter-xl py-3.5 text-label-lg rounded',
  };

  const iconSizes = {
    sm: 'text-[16px]',
    md: 'text-[18px]',
    lg: 'text-[20px]',
    xl: 'text-[20px]',
  };

  const buttonStyles = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}`;

  const buttonContent = (
    <>
      {loading ? (
        <svg className={`animate-spin ${iconSizes[size]}`} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      ) : icon && iconPosition === 'left' && (
        <span className={`material-symbols-outlined ${iconSizes[size]} mr-1.5`} aria-hidden="true">{icon}</span>
      )}
      {children}
      {icon && iconPosition === 'right' && (
        <span className={`material-symbols-outlined ${iconSizes[size]} ml-1.5`} aria-hidden="true">{icon}</span>
      )}
    </>
  );

  if (asChild && isValidElement(children)) {
    return cloneElement(children, {
      ...props,
      ref,
      className: `${buttonStyles} ${children.props.className || ''}`,
      disabled: disabled || loading,
      'aria-disabled': disabled || loading,
    });
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={buttonStyles}
      {...props}
    >
      {buttonContent}
    </button>
  );
});

Button.displayName = 'Button';

export default Button;