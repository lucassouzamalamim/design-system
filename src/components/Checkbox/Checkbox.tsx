import { forwardRef, useId } from 'react';
import * as RadixCheckbox from '@radix-ui/react-checkbox';
import { Check, Minus } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface CheckboxProps {
  /** Visible label */
  label?: string;
  /** Helper text below label */
  description?: string;
  /** Error message */
  error?: string;
  /** Controlled checked state */
  checked?: boolean | 'indeterminate';
  /** Default checked state */
  defaultChecked?: boolean;
  /** Change handler */
  onCheckedChange?: (checked: boolean | 'indeterminate') => void;
  /** Disable the checkbox */
  disabled?: boolean;
  /** HTML id attribute */
  id?: string;
  /** Additional className */
  className?: string;
}

export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(
  (
    { label, description, error, checked, defaultChecked, onCheckedChange, disabled, id, className },
    ref
  ) => {
    const generatedId = useId();
    const checkboxId = id ?? generatedId;
    const descId = `${checkboxId}-desc`;
    const hasError = Boolean(error);

    return (
      <div className={cn('flex flex-col gap-1', className)}>
        <div className="flex items-start gap-2.5">
          <RadixCheckbox.Root
            ref={ref}
            id={checkboxId}
            checked={checked}
            defaultChecked={defaultChecked}
            onCheckedChange={onCheckedChange}
            disabled={disabled}
            aria-describedby={description || error ? descId : undefined}
            aria-invalid={hasError}
            className={cn(
              'flex shrink-0 items-center justify-center',
              'w-[18px] h-[18px] mt-px',
              'rounded-[var(--radius-sm)] border border-[var(--border-color)]',
              'bg-[var(--surface)] transition-colors duration-150 cursor-pointer',
              'hover:border-[var(--primary)]',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]',
              'data-[state=checked]:bg-[var(--primary)] data-[state=checked]:border-[var(--primary)]',
              'data-[state=indeterminate]:bg-[var(--primary)] data-[state=indeterminate]:border-[var(--primary)]',
              hasError && 'border-[var(--negative)]',
              'disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          >
            <RadixCheckbox.Indicator>
              {checked === 'indeterminate' ? (
                <Minus size={11} className="text-white" strokeWidth={3} />
              ) : (
                <Check size={11} className="text-white" strokeWidth={3} />
              )}
            </RadixCheckbox.Indicator>
          </RadixCheckbox.Root>

          {(label || description) && (
            <div className="flex flex-col gap-0.5">
              {label && (
                <label
                  htmlFor={checkboxId}
                  className={cn(
                    'text-sm font-[500] text-[var(--ink)] leading-[18px] cursor-pointer select-none',
                    disabled && 'opacity-50 cursor-not-allowed'
                  )}
                >
                  {label}
                </label>
              )}
              {description && (
                <p id={descId} className="text-xs text-[var(--muted)] leading-none">
                  {description}
                </p>
              )}
            </div>
          )}
        </div>

        {error && (
          <p className="text-xs text-[var(--negative)] leading-none ml-[26px]" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
