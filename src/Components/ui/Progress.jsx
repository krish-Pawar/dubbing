import { forwardRef } from 'react';

const Progress = forwardRef(({
  value = 0,
  max = 100,
  showLabel = false,
  size = 'md',
  className = '',
  ...props
}, ref) => {
  const percentage = Math.max(0, Math.min(100, Math.round((value / max) * 100)));

  const sizes = {
    sm: 'h-1',
    md: 'h-1.5',
    lg: 'h-2',
    xl: 'h-3',
  };

  return (
    <div ref={ref} className={className} {...props}>
      {showLabel && (
        <div className="flex items-center justify-between text-label-sm mb-1">
          <span className="text-primary-navy font-semibold">Progress</span>
          <span className="text-primary-text tabular-nums">{percentage}%</span>
        </div>
      )}
      <div className={`w-full ${sizes[size]} bg-border-subtle rounded-full overflow-hidden`}>
        <div
          className="h-full bg-primary-blue rounded-full transition-all duration-surface-enter"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progress"
        />
      </div>
    </div>
  );
});

Progress.displayName = 'Progress';

export default Progress;