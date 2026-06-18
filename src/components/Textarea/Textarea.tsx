import { forwardRef, useId } from 'react';
import { cn } from '../../lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Visible label */
  label?: string;
  /** Helper text below the field */
  helperText?: string;
  /** Error message */
  error?: string;
  /** Show character count (requires maxLength) */
  showCount?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, helperText, error, showCount, className, id, maxLength, value, defaultValue, ...props }, ref) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const helperId = `${textareaId}-helper`;
    const hasError = Boolean(error);

    const charCount = typeof value === 'string' ? value.length : typeof defaultValue === 'string' ? defaultValue.length : 0;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-[500] text-[var(--ink)] leading-none select-none"
          >
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          aria-describedby={helperText || error ? helperId : undefined}
          aria-invalid={hasError}
          className={cn(
            'w-full min-h-[88px] text-sm bg-[var(--surface)] text-[var(--ink)]',
            'border border-[var(--border-color)] rounded-[var(--radius-md)]',
            'px-3 py-2 resize-y transition-colors duration-150',
            'placeholder:text-[var(--muted)]',
            'hover:border-[var(--muted)]',
            'focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20',
            hasError && 'border-[var(--negative)] focus:border-[var(--negative)] focus:ring-[var(--negative)]',
            'disabled:opacity-50 disabled:cursor-not-allowed disabled:resize-none disabled:bg-[var(--bg)]',
            className
          )}
          {...props}
        />

        <div className="flex justify-between items-start">
          {(helperText || error) && (
            <p
              id={helperId}
              className={cn(
                'text-xs leading-none',
                hasError ? 'text-[var(--negative)]' : 'text-[var(--muted)]'
              )}
              role={hasError ? 'alert' : undefined}
            >
              {error ?? helperText}
            </p>
          )}
          {showCount && maxLength && (
            <p className="text-xs text-[var(--muted)] leading-none ml-auto font-mono tabular-nums">
              {charCount}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
