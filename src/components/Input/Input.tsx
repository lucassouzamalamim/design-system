import { forwardRef, useId } from 'react';
import { cn } from '../../lib/utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Visible label above the field */
  label?: string;
  /** Descriptive text below the field */
  helperText?: string;
  /** Error message — sets aria-invalid and shows error styling */
  error?: string;
  /** Icon or element displayed on the left side */
  leftAdornment?: React.ReactNode;
  /** Icon or element displayed on the right side */
  rightAdornment?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { label, helperText, error, leftAdornment, rightAdornment, className, id, ...props },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const helperId = `${inputId}-helper`;
    const hasError = Boolean(error);

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-[500] text-[var(--ink)] leading-none select-none"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftAdornment && (
            <span
              className="absolute left-3 flex items-center text-[var(--muted)] pointer-events-none"
              aria-hidden="true"
            >
              {leftAdornment}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            aria-describedby={helperText || error ? helperId : undefined}
            aria-invalid={hasError}
            className={cn(
              'w-full h-9 text-sm bg-[var(--surface)] text-[var(--ink)]',
              'border border-[var(--border-color)] rounded-[var(--radius-md)]',
              'px-3 transition-colors duration-150',
              'placeholder:text-[var(--muted)]',
              'hover:border-[var(--muted)]',
              'focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-20',
              hasError && 'border-[var(--negative)] focus:border-[var(--negative)] focus:ring-[var(--negative)]',
              leftAdornment && 'pl-9',
              rightAdornment && 'pr-9',
              'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-[var(--bg)]',
              className
            )}
            {...props}
          />

          {rightAdornment && (
            <span
              className="absolute right-3 flex items-center text-[var(--muted)] pointer-events-none"
              aria-hidden="true"
            >
              {rightAdornment}
            </span>
          )}
        </div>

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
      </div>
    );
  }
);

Input.displayName = 'Input';
