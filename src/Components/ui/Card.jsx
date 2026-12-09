import { forwardRef } from 'react';

const Card = forwardRef(({
  variant = 'outlined',
  children,
  className = '',
  padding = 'lg',
  ...props
}, ref) => {
  const variants = {
    outlined: 'bg-pure-white border border-border-subtle rounded-md',
    elevated: 'bg-pure-white border border-border-subtle rounded-lg shadow-[0_8px_30px_rgba(16,29,53,0.06)]',
    featured: 'bg-pure-white border-2 border-primary-blue rounded-md shadow-[0_8px_30px_rgba(16,29,53,0.06)]',
    dark: 'bg-primary-navy text-pure-white rounded-md',
  };

  const paddings = {
    none: '',
    sm: 'p-gutter-sm',
    md: 'p-gutter-md',
    lg: 'p-gutter-lg',
    xl: 'p-gutter-xl',
  };

  return (
    <article
      ref={ref}
      className={`${variants[variant]} ${paddings[padding]} ${className}`}
      {...props}
    >
      {children}
    </article>
  );
});

Card.displayName = 'Card';

export default Card;