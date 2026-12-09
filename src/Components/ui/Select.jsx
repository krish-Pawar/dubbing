import { forwardRef, useState, useRef, useEffect } from 'react';

const Select = forwardRef(({
  label,
  value,
  options = [],
  onChange,
  placeholder = 'Select...',
  searchable = false,
  disabled = false,
  error,
  className = '',
  id,
  name,
  'aria-label': ariaLabel,
  ...props
}, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target) &&
          menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter(opt =>
    opt?.label?.toLowerCase?.().includes(searchQuery.toLowerCase())
  );

  const handleOptionClick = (option) => {
    onChange?.(option.value);
    setIsOpen(false);
  };

  const selectedOption = options.find(opt => opt?.value === value) || options[0] || { label: placeholder, value: '', flag: '' };

  return (
    <div className={`relative ${className}`} ref={triggerRef}>
      <label className="font-label text-label-md text-primary-navy mb-1.5 block">{label}</label>
      <button
        type="button"
        ref={ref}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={ariaLabel}
        disabled={disabled}
        className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded bg-pure-white border ${
          error ? 'border-error-red' : 'border-border-subtle'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-primary-blue'} text-body-md text-primary-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-blue transition-colors duration-state-change`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <span className="flex items-center gap-2 truncate">
          {selectedOption?.flag && <span>{selectedOption.flag}</span>}
          {selectedOption?.label}
        </span>
        <span className="material-symbols-outlined text-secondary-text text-[20px] shrink-0" aria-hidden="true">
          expand_more
        </span>
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          className="absolute top-full left-0 right-0 mt-1 z-30 bg-pure-white border border-border-subtle rounded-md shadow-[0_8px_30px_rgba(16,29,53,0.08)] p-2"
          role="listbox"
        >
          {searchable && (
            <input
              type="search"
              placeholder="Search language..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onClick={(e) => e.stopPropagation()}
              className="w-full px-3 py-1.5 mb-1.5 rounded bg-background border border-border-subtle text-body-sm text-primary-text focus:border-primary-blue focus:ring-1 focus:ring-primary-blue"
            />
          )}
          <ul role="listbox" className="max-h-52 overflow-y-auto flex flex-col gap-0.5">
            {filteredOptions.map((option) => (
              <li key={option?.value || option?.label}>
                <button
                  type="button"
                  role="option"
                  aria-selected={option?.value === value}
                  className={`w-full text-left px-3 py-2 rounded text-body-sm flex items-center justify-between ${
                    option?.value === value
                      ? 'bg-primary-tint text-primary-blue-hover font-semibold'
                      : 'text-primary-navy hover:bg-background'
                  }`}
                  onClick={() => handleOptionClick(option)}
                  onMouseDown={(e) => e.preventDefault()}
                >
                  <span className="flex items-center gap-2">
                    {option?.flag && <span>{option.flag}</span>}
                    {option?.label}
                  </span>
                  {option?.value === value && (
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">check</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
});

Select.displayName = 'Select';

export default Select;