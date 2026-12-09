import { forwardRef } from 'react';

const Badge = forwardRef(({
  variant = 'status',
  children,
  className = '',
  icon,
  iconPosition = 'left',
  ...props
}, ref) => {
  const variants = {
    status: 'bg-primary-tint text-primary-blue-hover border border-border-subtle',
    success: 'bg-success-tint text-primary-navy',
    error: 'bg-error-tint text-error-red border border-error-red/30',
    neutral: 'bg-surface-muted text-primary-navy border border-border-subtle',
  };

  const baseStyles = 'inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full font-label text-label-sm';

  return (
    <span
      ref={ref}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && iconPosition === 'left' && (
        <span className="material-symbols-outlined text-[15px]" aria-hidden="true">{icon}</span>
      )}
      {children}
      {icon && iconPosition === 'right' && (
        <span className="material-symbols-outlined text-[15px]" aria-hidden="true">{icon}</span>
      )}
    </span>
  );
});

Badge.displayName = 'Badge';

export default Badge;