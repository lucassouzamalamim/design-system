import { useId } from 'react';
import * as RadixRadio from '@radix-ui/react-radio-group';
import { cn } from '../../lib/utils';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  /** Group label (rendered as a legend-equivalent) */
  label?: string;
  /** Radio options */
  options: RadioOption[];
  /** Controlled value */
  value?: string;
  /** Default selected value */
  defaultValue?: string;
  /** Change handler */
  onValueChange?: (value: string) => void;
  /** Disable entire group */
  disabled?: boolean;
  /** Horizontal layout */
  orientation?: 'horizontal' | 'vertical';
  /** Error message */
  error?: string;
  /** Additional className */
  className?: string;
}

export function RadioGroup({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  disabled,
  orientation = 'vertical',
  error,
  className,
}: RadioGroupProps) {
  const groupId = useId();
  const hasError = Boolean(error);

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {label && (
        <span
          id={`${groupId}-label`}
          className="text-sm font-[500] text-[var(--ink)] leading-none select-none"
        >
          {label}
        </span>
      )}

      <RadixRadio.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
        aria-labelledby={label ? `${groupId}-label` : undefined}
        aria-invalid={hasError}
        orientation={orientation}
        className={cn(
          'flex gap-3',
          orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'
        )}
      >
        {options.map((option) => (
          <RadioItem key={option.value} groupId={groupId} {...option} />
        ))}
      </RadixRadio.Root>

      {error && (
        <p className="text-xs text-[var(--negative)] leading-none" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

interface RadioItemProps extends RadioOption {
  groupId: string;
}

function RadioItem({ value, label, description, disabled, groupId }: RadioItemProps) {
  const itemId = `${groupId}-${value}`;

  return (
    <div className="flex items-start gap-2.5">
      <RadixRadio.Item
        id={itemId}
        value={value}
        disabled={disabled}
        className={cn(
          'flex shrink-0 items-center justify-center',
          'w-[18px] h-[18px] mt-px',
          'rounded-full border border-[var(--border-color)] bg-[var(--surface)]',
          'transition-colors duration-150 cursor-pointer',
          'hover:border-[var(--primary)]',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]',
          'data-[state=checked]:border-[var(--primary)]',
          'disabled:opacity-50 disabled:cursor-not-allowed'
        )}
      >
        <RadixRadio.Indicator className="flex items-center justify-center">
          <span className="w-[8px] h-[8px] rounded-full bg-[var(--primary)] block" />
        </RadixRadio.Indicator>
      </RadixRadio.Item>

      <div className="flex flex-col gap-0.5">
        <label
          htmlFor={itemId}
          className={cn(
            'text-sm font-[500] text-[var(--ink)] leading-[18px] cursor-pointer select-none',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          {label}
        </label>
        {description && (
          <p className="text-xs text-[var(--muted)] leading-none">{description}</p>
        )}
      </div>
    </div>
  );
}
