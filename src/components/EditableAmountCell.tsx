import React, { useState, useEffect } from 'react';
import { parseAmount, formatAmount, type Locale } from '../utils/locale';
import { cn } from '@/lib/utils';
interface EditableAmountCellProps {
  value: number;
  locale: Locale;
  currency?: string;
  onChange: (newValue: number | null) => void;
  onBlur?: () => void;
  error?: string;
  className?: string;
}
export function EditableAmountCell({
  value,
  locale,
  currency = '',
  onChange,
  onBlur,
  error,
  className,
}: EditableAmountCellProps) {
  const [inputValue, setInputValue] = useState(formatAmount(value, locale, currency));
  const [isFocused, setIsFocused] = useState(false);
  useEffect(() => {
    if (!isFocused) {
      setInputValue(formatAmount(value, locale, currency));
    }
  }, [value, locale, currency, isFocused]);
  const handleFocus = () => {
    setIsFocused(true);
    setInputValue(value.toFixed(2));
  };
  const handleBlur = () => {
    setIsFocused(false);
    const parsed = parseAmount(inputValue);
    if (parsed !== null) {
      onChange(parsed);
    }
    setInputValue(formatAmount(value, locale, currency));
    onBlur?.();
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };
  return (
    <div className="relative">
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
        className={cn(
          'w-full px-2 py-1 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-[#4F008C] focus:border-transparent',
          error ? 'border-red-500 bg-red-50' : 'border-gray-300',
          className
        )}
      />
      {error && <div className="absolute top-full left-0 text-xs text-red-600 mt-1">{error}</div>}
    </div>
  );
}